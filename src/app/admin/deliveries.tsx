import { db } from '@/lib/db'
import { deliver } from '@/lib/delivery'
import { getAdminSession } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

async function retry(form: FormData) {
  'use server'
  if (!(await getAdminSession())) redirect('/admin/login')
  const id = String(form.get('id'))
  // Release a failed attempt's backoff. An in-flight worker still owns its lease.
  await db.automationEvent.updateMany({
    where: { id, deliveredAt: null, lastError: { not: null } },
    data: { leaseUntil: null, lastError: null },
  })
  await deliver(id)
  revalidatePath('/admin')
}
export async function Deliveries() {
  const events = await db.automationEvent.findMany({ orderBy: { createdAt: 'desc' }, take: 100 })
  const enabled = Boolean(process.env.N8N_WEBHOOK_URL && process.env.N8N_WEBHOOK_TOKEN)
  return (
    <>
      <p>
        {enabled
          ? 'Webhook configured. Failed deliveries retry automatically.'
          : 'Events are queued. Set N8N_WEBHOOK_URL and N8N_WEBHOOK_TOKEN to enable delivery.'}
      </p>
      {!events.length && <p className="mt-4">No submissions yet.</p>}
      <ul className="divide-y">
        {events.map((e) => (
          <li key={e.id} className="space-y-1 py-3">
            <b>{e.kind}</b> · {e.createdAt.toISOString()}
            <p>
              {e.deliveredAt ? 'Delivered' : (e.lastError ?? 'Queued')} · {e.attempts} attempts
            </p>
            {!e.deliveredAt && enabled && (
              <form action={retry}>
                <input type="hidden" name="id" value={e.id} />
                <button className="underline">Retry delivery</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
