import { db } from '@/lib/db'
export const dynamic = 'force-dynamic'
export async function GET() {
  try {
    const initialized = await db.siteSetting.findUnique({
      where: { key: 'cmsInitialized' },
      select: { key: true },
    })
    return Response.json({ ready: !!initialized }, { status: initialized ? 200 : 503 })
  } catch {
    return Response.json({ ready: false }, { status: 503 })
  }
}
