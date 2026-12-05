import { randomBytes } from 'node:crypto'
import { hash, Algorithm } from '@node-rs/argon2'
const password = randomBytes(24).toString('base64url')
const encoded = await hash(password, {
  algorithm: Algorithm.Argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
})
console.log('Admin login password (store in your password manager):', password)
console.log('ADMIN_PASSWORD_HASH_B64=' + Buffer.from(encoded).toString('base64'))
console.log('NEXTAUTH_SECRET=' + randomBytes(32).toString('hex'))
console.log('N8N_WEBHOOK_TOKEN=' + randomBytes(32).toString('hex'))
