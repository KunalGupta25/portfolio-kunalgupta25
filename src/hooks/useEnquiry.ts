'use client'
import { useRef, useState } from 'react'
import { toast } from 'sonner'
export function useEnquiry() {
  const previous = useRef({ body: '', key: '' })
  const active = useRef(false)
  const [sending, setSending] = useState(false)
  async function send(payload: object) {
    if (active.current) return false
    active.current = true
    setSending(true)
    try {
      const body = JSON.stringify(payload)
      if (previous.current.body !== body) previous.current = { body, key: crypto.randomUUID() }
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'idempotency-key': previous.current.key },
        body,
      })
      if (!response.ok) throw new Error((await response.json()).error ?? 'Please retry.')
      previous.current = { body: '', key: '' }
      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Submission failed. Please retry.')
      return false
    } finally {
      active.current = false
      setSending(false)
    }
  }
  return { send, sending }
}
