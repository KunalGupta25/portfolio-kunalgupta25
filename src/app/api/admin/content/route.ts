import { z } from 'zod'
import { Prisma } from '@prisma/client'
import { requireAdmin } from '@/lib/require-admin'
import { isCollection } from '@/lib/cms/schema'
import { saveRecord } from '@/lib/cms/store'
import { readJSON } from '@/lib/request'

const mutation = z.object({
  collection: z.string(),
  id: z.string().min(1).optional(),
  revision: z.iso.datetime().optional(),
  action: z.enum(['save', 'delete']),
  data: z.unknown().optional(),
})
export async function POST(request: Request) {
  const guard = await requireAdmin()
  if (!guard.ok) return guard.response
  if (request.headers.get('origin') !== new URL(process.env.NEXTAUTH_URL ?? request.url).origin)
    return Response.json({ error: 'Invalid origin' }, { status: 403 })
  try {
    const { collection, id, revision, data, action } = mutation.parse(await readJSON(request, 512000))
    if (!isCollection(collection)) return Response.json({ error: 'Unknown collection' }, { status: 400 })
    const count = await saveRecord(collection, id, revision, data, action === 'delete')
    if (!count)
      return Response.json({ error: 'This record changed. Reload before saving.' }, { status: 409 })
    return Response.json({ ok: true })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
      return Response.json({ error: 'That slug or number already exists.' }, { status: 409 })
    if (error instanceof z.ZodError)
      return Response.json(
        { error: error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('\n') },
        { status: 422 },
      )
    if (
      error instanceof Prisma.PrismaClientKnownRequestError ||
      error instanceof Prisma.PrismaClientInitializationError
    ) {
      console.error('CMS write failed', error.name)
      return Response.json({ error: 'Database unavailable.' }, { status: 503 })
    }
    return Response.json({ error: 'Invalid record or request.' }, { status: 400 })
  }
}
