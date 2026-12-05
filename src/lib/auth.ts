/**
 * Auth.js (next-auth v4) configuration — admin credentials sign-in.
 *
 * Design:
 * - Credentials provider: ADMIN_EMAIL + ADMIN_PASSWORD_HASH (argon2id) from env.
 *   There is exactly one admin, so no User table is needed.
 * - Sessions are JWTs (edge-friendly middleware) that carry `adminSessionId`,
 *   which references a row in the Prisma `Session` table. Route handlers call
 *   `requireAdmin()` which re-checks that row — giving server-side revocation
 *   (logout deletes the row; DB check is cheap on a single SQLite instance)
 *   without making Prisma middleware-incompatible.
 * - Login attempts are rate limited per email with rate-limiter-flexible
 *   (memory limiter is fine for the single-container Dokploy deployment).
 *
 * Generate the hash with:  bun scripts/hash-password.ts '<password>'
 */
import { randomBytes } from 'crypto'

import { hash, verify } from '@node-rs/argon2'
import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { RateLimiterMemory } from 'rate-limiter-flexible'

import { db } from '@/lib/db'

/* ------------------------------ Configuration ----------------------------- */

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12 // 12 hours

// OWASP-recommended argon2id parameters for interactive logins.
const ARGON2ID_OPTS = {
  memoryCost: 19456, // KiB
  timeCost: 2,
  parallelism: 1,
} as const

const loginLimiter = new RateLimiterMemory({
  points: 5, // attempts
  duration: 60, // per 60 s, per email
})

/* --------------------------- Credential checking --------------------------- */

function adminEmail(): string {
  return (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
}

/**
 * Verify email + password against the env-stored argon2id hash.
 * Exported for testability; `authorize` wraps it with rate limiting.
 * All failures return null (no user enumeration, no error detail leakage).
 */
export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<{ email: string } | null> {
  const expectedEmail = adminEmail()
  const passwordHash = process.env.ADMIN_PASSWORD_HASH_B64
    ? Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64, 'base64').toString('utf8')
    : process.env.ADMIN_PASSWORD_HASH

  if (!expectedEmail || !passwordHash) {
    console.error(
      '[auth] ADMIN_EMAIL / ADMIN_PASSWORD_HASH not configured — admin login disabled',
    )
    return null
  }

  const emailOk = email.trim().toLowerCase() === expectedEmail
  if (!emailOk) return null

  const passwordOk = await verify(passwordHash, password, ARGON2ID_OPTS)
  if (!passwordOk) return null

  return { email: expectedEmail }
}

/**
 * Create a fresh, revocable Session row (housekeeping expired rows first).
 * Returns the random session token embedded into the JWT as adminSessionId.
 * Exported so the seeding flow can be smoke-tested without the NextAuth runtime.
 */
export async function createAdminSession(): Promise<string> {
  await db.session.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  })
  const sessionId = randomBytes(32).toString('base64url')
  await db.session.create({
    data: {
      id: sessionId,
      expiresAt: new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000),
    },
  })
  return sessionId
}

/* -------------------------------- Auth options ------------------------------ */

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: SESSION_MAX_AGE_SECONDS,
  },
  providers: [
    CredentialsProvider({
      name: 'Admin credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email
        const password = credentials?.password
        if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
          return null
        }

        // Brute-force guard: consume BEFORE verification so failures count.
        try {
          await loginLimiter.consume(email.trim().toLowerCase(), 1)
        } catch {
          console.warn(`[auth] rate limit exceeded for ${email}`)
          return null
        }

        const admin = await verifyAdminCredentials(email, password)
        if (!admin) return null

        // Create the revocable session row the JWT will reference.
        const sessionId = await createAdminSession()

        return { id: sessionId, email: admin.email, sessionId }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.adminSessionId = (user as { sessionId?: string }).sessionId ?? ''
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      const sid = token.adminSessionId
      if (typeof sid === 'string' && sid) {
        session.adminSessionId = sid
        session.user = { name: 'Admin', email: token.email ?? adminEmail() }
      }
      return session
    },
  },
  events: {
    // Logout (and forced sign-out) revokes the session row server-side.
    async signOut(message) {
      const token = (message as { token?: { adminSessionId?: unknown } }).token
      const sid = token?.adminSessionId
      if (typeof sid === 'string' && sid) {
        await db.session.deleteMany({ where: { id: sid } })
      }
    },
  },
}

/* ------------------------------ Server helpers ------------------------------ */

export interface AdminSession {
  email: string
  sessionId: string
}

/**
 * Resolve the current admin session for server code (route handlers,
 * server components). Returns null unless:
 *  1. a valid Auth.js JWT exists, AND
 *  2. the referenced Session row still exists and is unexpired (revocation).
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const { getServerSession } = await import('next-auth')
  const session = await getServerSession(authOptions)
  const sid = session?.adminSessionId
  const email = session?.user?.email
  if (!sid || !email) return null

  const row = await db.session.findUnique({ where: { id: sid } })
  if (!row || row.expiresAt.getTime() < Date.now()) return null

  return { email, sessionId: sid }
}
