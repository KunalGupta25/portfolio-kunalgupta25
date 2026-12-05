import { redirect } from 'next/navigation'

export default function AdminLoginPage() {
  redirect('/api/auth/signin?callbackUrl=%2Fadmin')
}
