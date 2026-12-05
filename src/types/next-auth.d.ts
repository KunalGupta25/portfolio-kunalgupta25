import 'next-auth'

import type { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    /** Token of the Session row in SQLite — enables server-side revocation. */
    adminSessionId?: string
    user?: DefaultSession['user']
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    adminSessionId?: string
  }
}
