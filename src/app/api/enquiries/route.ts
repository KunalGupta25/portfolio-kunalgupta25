import { z } from 'zod'
import { Prisma } from '@prisma/client'
import { RateLimiterMemory } from 'rate-limiter-flexible'
import { db } from '@/lib/db'
import { readJSON } from '@/lib/request'

const email = z.email().max(254)
const text = z.string().trim().min(1).max(200)
const optional = z.string().max(1500)
const brief = z.object({
  projectType: text,
  title: optional,
  idea: optional,
  goal: text,
  audience: optional,
  features: optional,
  scopeNotes: optional,
  budgetRange: text,
  techPrefs: optional,
  assets: optional,
  startDate: optional,
  deadline: optional,
  budgetBand: text,
  notes: optional,
})
const body = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('contact'),
    email,
    name: text,
    projectType: text,
    message: z.string().trim().min(20).max(1200),
  }),
  z.object({ kind: z.literal('brief'), email, name: text, brief }),
  z.object({
    kind: z.literal('booking'),
    email,
    name: text,
    type: z.enum(['project-discussion', 'technical-consultation', 'career-mentorship']),
    date: z.iso.date(),
    time: z.enum(['11:00 AM', '2:00 PM', '4:00 PM', '6:00 PM IST']),
    notes: optional,
  }),
])
const limit = new RateLimiterMemory({ points: 8, duration: 600 })
const total = new RateLimiterMemory({ points: 120, duration: 60 })
export async function POST(request: Request) {
  const key = z.uuid().safeParse(request.headers.get('idempotency-key'))
  if (!key.success) return Response.json({ error: 'Missing request ID' }, { status: 400 })
  let data: z.infer<typeof body>
  try {
    data = body.parse(await readJSON(request, 18000))
  } catch {
    return Response.json({ error: 'Check your contact details and required fields.' }, { status: 422 })
  }
  if (data.kind === 'booking') {
    const hours: Record<string, string> = {
      '11:00 AM': '11',
      '2:00 PM': '14',
      '4:00 PM': '16',
      '6:00 PM IST': '18',
    }
    if (Date.parse(data.date + 'T' + hours[data.time] + ':00:00+05:30') <= Date.now())
      return Response.json({ error: 'Choose a future time (IST).' }, { status: 422 })
  }
  const payload = JSON.stringify(data)
  const id = key.data
  function duplicate(existing: string) {
    return existing === payload
      ? Response.json({ ok: true })
      : Response.json({ error: 'Request ID already used' }, { status: 409 })
  }
  const previous = await db.automationEvent.findUnique({ where: { id }, select: { payload: true } })
  if (previous) return duplicate(previous.payload)
  try {
    await total.consume('all')
    await limit.consume(data.email.toLowerCase())
  } catch {
    return Response.json({ error: 'Too many submissions. Try again later.' }, { status: 429 })
  }
  try {
    await db.$transaction(async (tx) => {
      await tx.automationEvent.create({ data: { id, kind: data.kind, payload } })
      if (data.kind === 'booking') {
        await tx.booking.create({
          data: {
            id,
            client: data.name,
            email: data.email,
            type: data.type,
            date: data.date,
            time: data.time,
            notes: data.notes,
          },
        })
      } else {
        await tx.lead.create({
          data: {
            id,
            name: data.name,
            email: data.email,
            company: '',
            service: data.kind === 'brief' ? data.brief.projectType : data.projectType,
            notes: data.kind === 'brief' ? JSON.stringify(data.brief, null, 2) : data.message,
          },
        })
      }
    })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      const saved = await db.automationEvent.findUnique({ where: { id } })
      if (saved) return duplicate(saved.payload)
    }
    console.error('Could not record enquiry')
    return Response.json({ error: 'Could not save your submission. Please retry.' }, { status: 503 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
