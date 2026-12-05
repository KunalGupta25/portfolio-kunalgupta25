import { drain } from '../src/lib/delivery'
import { setTimeout as sleep } from 'node:timers/promises'
async function run() {
  while (true) {
    try {
      await drain()
    } catch {
      console.error('Notification queue unavailable; retrying in 15s')
    }
    await sleep(15000)
  }
}
void run()
