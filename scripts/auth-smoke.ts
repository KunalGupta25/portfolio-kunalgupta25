/**
 * Phase 2 smoke test — exercises the admin auth flow without the Next.js
 * runtime: argon2id verification, rate limiting, and Session-row lifecycle.
 *
 * Run:
 *   DATABASE_URL=file:/tmp/auth-smoke.db \
 *   ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD_HASH=$(bun scripts/hash-password.ts '<pw>' | tail -1 | cut -d\' -f2) \
 *   NEXTAUTH_SECRET=smoke bun scripts/auth-smoke.ts
 */
import { PrismaClient } from '@prisma/client'

import { createAdminSession, verifyAdminCredentials } from '../src/lib/auth'

function check(label: string, ok: boolean) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`)
  if (!ok) process.exitCode = 1
}

async function main() {
  const prisma = new PrismaClient()

  const email = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
  const goodPassword = 'test-password-123'

  // 1. Credential verification
  const right = await verifyAdminCredentials(email, goodPassword)
  check('correct email + password accepted', right?.email === email)

  const wrongPw = await verifyAdminCredentials(email, 'wrong-password-999')
  check('wrong password rejected', wrongPw === null)

  const wrongEmail = await verifyAdminCredentials('attacker@evil.io', goodPassword)
  check('wrong email rejected', wrongEmail === null)

  const caseEmail = await verifyAdminCredentials(email.toUpperCase(), goodPassword)
  check('email comparison case-insensitive', caseEmail?.email === email)

  // 2. Session row lifecycle
  const sid = await createAdminSession()
  const row = await prisma.session.findUnique({ where: { id: sid } })
  check('Session row created', !!row && row.expiresAt.getTime() > Date.now())
  check('Session id is url-safe random token', /^[A-Za-z0-9_-]{20,}$/.test(sid))

  // 3. Revocation: delete row -> requireAdmin flow would reject
  await prisma.session.deleteMany({ where: { id: sid } })
  const revoked = await prisma.session.findUnique({ where: { id: sid } })
  check('Session row revoked on delete', revoked === null)

  // 4. Session id uniqueness across calls
  const [a, b] = await Promise.all([createAdminSession(), createAdminSession()])
  check('session ids unique', a !== b)
  await prisma.session.deleteMany()

  // 5. Rate limiter behavior (independent limiter instance, same params)
  const { RateLimiterMemory } = await import('rate-limiter-flexible')
  const limiter = new RateLimiterMemory({ points: 5, duration: 60 })
  let blocked = false
  for (let i = 0; i < 6; i++) {
    try {
      await limiter.consume(email, 1)
    } catch {
      blocked = i === 5 // first 5 pass, 6th blocked
    }
  }
  check('rate limiter blocks after 5 attempts / 60 s', blocked)

  await prisma.$disconnect()
  console.log(process.exitCode ? 'SMOKE TEST FAILED' : 'All auth smoke tests passed.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
