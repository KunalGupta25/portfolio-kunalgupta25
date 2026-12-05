/**
 * Generate an argon2id hash for ADMIN_PASSWORD_HASH.
 *
 * Usage:  bun scripts/hash-password.ts '<password>'
 * Output: an env line to paste into .env
 */
import { hash } from '@node-rs/argon2'

const password = process.argv[2]

if (!password || password.length < 8) {
  console.error("Usage: bun scripts/hash-password.ts '<password>'  (min 8 chars)")
  process.exit(1)
}

// Same parameters as src/lib/auth.ts (OWASP-recommended for interactive logins).
const hashValue = await hash(password, {
  memoryCost: 19456, // KiB
  timeCost: 2,
  parallelism: 1,
})

console.log('Add this to your .env (never commit the real file):')
console.log('')
console.log(`ADMIN_PASSWORD_HASH='${hashValue}'`)
