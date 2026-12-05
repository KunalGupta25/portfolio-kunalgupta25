/**
 * Guard for admin API route handlers. Combines the Auth.js JWT check with a
 * live lookup of the Session row, so revoking a session (logout, forced
 * expiry) takes effect immediately for every protected route.
 *
 * Usage in a route handler:
 *   const auth = await requireAdmin()
 *   if (!auth.ok) return auth.response
 *   const admin = auth.admin // { email, sessionId }
 */
import { NextResponse } from 'next/server'

import { getAdminSession, type AdminSession } from '@/lib/auth'

export type AdminGuard =
  | { ok: true; admin: AdminSession }
  | { ok: false; response: NextResponse }

export async function requireAdmin(): Promise<AdminGuard> {
  const admin = await getAdminSession()
  if (!admin) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }
  return { ok: true, admin }
}
