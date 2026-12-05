import { db } from './db'

export async function deliver(id: string) {
  const url = process.env.N8N_WEBHOOK_URL
  const token = process.env.N8N_WEBHOOK_TOKEN
  if (!url || !token) return
  const now = new Date()
  const claim = await db.automationEvent.updateMany({
    where: { id, deliveredAt: null, OR: [{ leaseUntil: null }, { leaseUntil: { lte: now } }] },
    data: { lastError: null, leaseUntil: new Date(now.getTime() + 60000), attempts: { increment: 1 } },
  })
  if (!claim.count) return
  const event = await db.automationEvent.findUniqueOrThrow({ where: { id } })
  let lastError: string | null = null
  try {
    const response = await fetch(url, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
      headers: {
        'content-type': 'application/json',
        authorization: 'Bearer ' + token,
        'idempotency-key': id,
      },
      body: JSON.stringify({
        id,
        kind: event.kind,
        createdAt: event.createdAt,
        data: JSON.parse(event.payload),
      }),
    })
    await response.body?.cancel()
    if (!response.ok) lastError = 'Webhook returned HTTP ' + response.status
  } catch {
    lastError = 'Webhook connection failed or timed out'
  }
  const retryMs = Math.min(3600000, 30000 * 2 ** Math.min(7, event.attempts - 1))
  await db.automationEvent.update({
    where: { id },
    data: {
      lastError,
      deliveredAt: lastError ? null : new Date(),
      leaseUntil: lastError ? new Date(Date.now() + retryMs) : null,
    },
  })
}
export async function drain() {
  if (!process.env.N8N_WEBHOOK_URL || !process.env.N8N_WEBHOOK_TOKEN) return
  const events = await db.automationEvent.findMany({
    where: { deliveredAt: null, OR: [{ leaseUntil: null }, { leaseUntil: { lte: new Date() } }] },
    select: { id: true },
    orderBy: { createdAt: 'asc' },
    take: 20,
  })
  for (const event of events) await deliver(event.id)
}
