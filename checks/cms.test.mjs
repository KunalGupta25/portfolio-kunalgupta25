import assert from 'node:assert/strict'
import test from 'node:test'
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { randomBytes, randomUUID } from 'node:crypto'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { PrismaClient } from '@prisma/client'
import { hash } from '@node-rs/argon2'

test('production CMS, forms, sessions and notification queue', { timeout: 120000 }, async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-check-'))
  const file = join(dir, 'site.db')
  writeFileSync(file, '')
  const database = 'file:' + file
  const db = new PrismaClient({ datasourceUrl: database })
  const secret = randomBytes(32).toString('hex')
  const password = randomBytes(24).toString('hex')
  let healthy = false
  const received = []
  const webhook = createServer(async (req, res) => {
    if (req.headers.authorization !== 'Bearer ' + secret) {
      res.writeHead(401)
      res.end()
      return
    }
    let raw = ''
    for await (const part of req) raw += part
    received.push(JSON.parse(raw))
    res.writeHead(healthy ? 200 : 503)
    res.end()
  })
  webhook.listen(0, '127.0.0.1')
  await once(webhook, 'listening')
  const socket = createServer()
  socket.listen(0, '127.0.0.1')
  await once(socket, 'listening')
  const port = socket.address().port
  await new Promise((resolve) => socket.close(resolve))
  const base = 'http://127.0.0.1:' + port
  const env = {
    ...process.env,
    DATABASE_URL: database,
    ADMIN_EMAIL: 'owner@example.test',
    ADMIN_PASSWORD_HASH_B64: Buffer.from(await hash(password)).toString('base64'),
    NEXTAUTH_SECRET: secret,
    NEXTAUTH_URL: base,
    PORT: String(port),
    HOSTNAME: '127.0.0.1',
    N8N_WEBHOOK_TOKEN: secret,
    N8N_WEBHOOK_URL: 'http://127.0.0.1:' + webhook.address().port,
  }
  const run = (args) => execFileSync(process.execPath, args, { env, stdio: 'pipe' })
  const seed = () => run(['--import', 'tsx', 'prisma/seed.ts'])
  let server
  t.after(async () => {
    if (server && server.exitCode === null) {
      const exited = once(server, 'exit')
      server.kill()
      await exited
    }
    await db.$disconnect()
    await new Promise((resolve) => webhook.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  })
  run(['node_modules/prisma/build/index.js', 'migrate', 'deploy'])
  seed()
  server = spawn(process.execPath, ['.next/standalone/server.js'], { env, stdio: 'ignore' })
  for (let i = 0; i < 100; i++) {
    if ((await fetch(base + '/api/health').catch(() => null))?.ok) break
    await sleep(100)
  }
  const request = (path, init = {}) => fetch(base + path, { redirect: 'manual', ...init })
  const cookies = new Map()
  async function auth(path, init = {}) {
    const response = await request(path, {
      ...init,
      headers: { ...init.headers, cookie: [...cookies].map(([k, v]) => k + '=' + v).join('; ') },
    })
    for (const header of response.headers.getSetCookie()) {
      const pair = header.split(';')[0]
      cookies.set(pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1))
    }
    return response
  }
  const save = (body, origin = base) =>
    auth('/api/admin/content', {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
  await t.test('anonymous access is guarded and credentials open the dashboard', async () => {
    assert.ok([302, 307].includes((await request('/admin')).status))
    assert.equal((await save({})).status, 401)
    const { csrfToken } = await (await auth('/api/auth/csrf')).json()
    await auth('/api/auth/callback/credentials', {
      method: 'POST',
      body: new URLSearchParams({
        csrfToken,
        email: env.ADMIN_EMAIL,
        password,
        callbackUrl: base + '/admin',
      }),
    })
    assert.equal((await auth('/api/auth/session')).status, 200)
    const dashboard = await auth('/admin')
    assert.equal(dashboard.status, 200)
    assert.match(await dashboard.text(), /Portfolio admin/)
    assert.equal((await save({}, 'https://other.example')).status, 403)
  })
  await t.test(
    'an edit publishes, stale saves conflict, drafts stay private and deletes persist across seeding',
    async () => {
      const hero = await db.siteSetting.findUniqueOrThrow({ where: { key: 'hero' } })
      const change = {
        collection: 'hero',
        action: 'save',
        id: 'hero',
        revision: hero.updatedAt.toISOString(),
        data: { ...JSON.parse(hero.value), name: 'Verified portfolio owner' },
      }
      assert.equal((await save(change)).status, 200)
      assert.match(await (await request('/')).text(), /Verified portfolio owner/)
      assert.equal((await save(change)).status, 409)
      const template = await db.blogPost.findFirstOrThrow()
      const data = {
        ...template,
        slug: 'cms-check',
        title: 'Private draft smoke check',
        published: false,
      }
      for (const key of ['sections', 'whatYouLearn', 'flowSteps', 'lessons'])
        data[key] = JSON.parse(data[key])
      assert.equal((await save({ collection: 'blogPost', action: 'save', data })).status, 200)
      assert.equal((await request('/blog/cms-check')).status, 404)
      assert.doesNotMatch(await (await request('/blog')).text(), /Private draft smoke check/)
      const draft = await db.blogPost.findUniqueOrThrow({ where: { slug: data.slug } })
      assert.equal(
        (
          await save({
            id: draft.id,
            revision: draft.updatedAt,
            collection: 'blogPost',
            action: 'save',
            data: { ...data, published: true },
          })
        ).status,
        200,
      )
      assert.equal((await request('/blog/cms-check')).status, 200)
      const post = await db.blogPost.findUniqueOrThrow({ where: { slug: data.slug } })
      assert.equal(
        (await save({ id: post.id, revision: post.updatedAt, collection: 'blogPost', action: 'delete' }))
          .status,
        200,
      )
      seed()
      assert.equal((await request('/blog/cms-check')).status, 404)
      assert.match(await (await request('/')).text(), /Verified portfolio owner/)
    },
  )
  await t.test('all public views render and each enquiry is recorded exactly once', async () => {
    for (const path of [
      '/projects',
      '/projects/anil-agro',
      '/services',
      '/services/ai-automation',
      '/ai-lab',
      '/automation-lab',
      '/blog',
      '/about',
      '/recruiters',
      '/contact',
      '/book-consultation',
      '/start-project',
      '/portal',
      '/terms',
      '/privacy',
    ]) {
      const response = await request(path)
      assert.equal(response.status, 200, path)
      assert.doesNotMatch(
        await response.text(),
        /NEXT_HTTP_ERROR_FALLBACK;500|Internal Server Error/,
        path,
      )
    }
    const person = { email: 'visitor@example.test', name: 'Test Visitor' }
    const cases = [
      {
        ...person,
        kind: 'contact',
        projectType: 'Website',
        message: 'A portfolio project for a small business.',
      },
      {
        ...person,
        kind: 'booking',
        type: 'project-discussion',
        date: '2099-12-05',
        time: '11:00 AM',
        notes: 'Morning',
      },
      {
        ...person,
        kind: 'brief',
        brief: {
          title: 'Web',
          projectType: 'website',
          idea: '',
          goal: 'Grow',
          audience: '',
          features: '',
          scopeNotes: '',
          budgetRange: 'A',
          techPrefs: '',
          assets: '',
          startDate: '',
          deadline: '',
          budgetBand: 'B',
          notes: '',
        },
      },
    ]
    for (const data of cases) {
      const init = {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'idempotency-key': randomUUID() },
        body: JSON.stringify(data),
      }
      assert.equal((await request('/api/enquiries', init)).status, 201)
      assert.equal((await request('/api/enquiries', init)).status, 200)
    }
    assert.equal(await db.lead.count(), 2)
    assert.equal(await db.booking.count(), 1)
    assert.equal(await db.automationEvent.count(), 3)
    assert.match(await (await auth('/admin?section=lead')).text(), /Test Visitor/)
  })
  await t.test('webhook failure preserves the submission and retries with the same ID', async () => {
    const drain = () =>
      new Promise((resolve, reject) => {
        const worker = spawn(
          process.execPath,
          [
            '--import',
            'tsx',
            '--input-type=module',
            '-e',
            "import mod from './src/lib/delivery.ts'; await mod.drain()",
          ],
          { env, stdio: 'inherit' },
        )
        worker.once('exit', (code) =>
          code === 0 ? resolve() : reject(new Error('Worker exited ' + code)),
        )
      })
    await drain()
    assert.equal(await db.automationEvent.count({ where: { deliveredAt: null, attempts: 1 } }), 3)
    healthy = true
    await db.automationEvent.updateMany({ data: { leaseUntil: null } })
    await drain()
    await drain()
    assert.equal(received.length, 6)
    assert.deepEqual(
      received
        .slice(0, 3)
        .map((e) => e.id)
        .sort(),
      received
        .slice(3)
        .map((e) => e.id)
        .sort(),
    )
    assert.equal(await db.automationEvent.count({ where: { deliveredAt: { not: null } } }), 3)
  })
  await t.test('revoking a session immediately closes the CMS', async () => {
    await db.session.deleteMany()
    assert.equal((await save({})).status, 401)
    assert.ok([302, 307].includes((await auth('/admin')).status))
  })
})
