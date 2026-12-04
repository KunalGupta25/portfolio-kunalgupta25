'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusChip } from '@/components/site/StatusChip'
import { portalThreads, type PortalMessage } from '@/content/portal'
import { cn } from '@/lib/utils'

export function PortalSupport() {
  const [threads, setThreads] = useState(() => portalThreads.map((t) => ({ ...t })))
  const [activeId, setActiveId] = useState(portalThreads[0].id)
  const [draft, setDraft] = useState('')

  const active = threads.find((t) => t.id === activeId) ?? threads[0]

  const handleSelect = (id: string) => {
    setActiveId(id)
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: 0 } : t)))
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    const message: PortalMessage = {
      id: `local-${Date.now()}`,
      author: 'client',
      text,
      time: 'Just now',
    }
    setThreads((prev) =>
      prev.map((t) => (t.id === activeId ? { ...t, messages: [...t.messages, message] } : t)),
    )
    setDraft('')
    toast.success('Message sent.')
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[300px,1fr]">
      {/* Thread list */}
      <div
        className={cn(
          'rounded-xl border bg-card p-3',
          'max-h-96 overflow-y-auto nice-scrollbar lg:max-h-[560px]',
        )}
        role="list"
        aria-label="Support conversations"
      >
        <ul className="space-y-1">
          {threads.map((thread) => (
            <li key={thread.id} role="listitem">
              <button
                type="button"
                onClick={() => handleSelect(thread.id)}
                aria-current={thread.id === activeId ? 'true' : undefined}
                className={cn(
                  'flex w-full min-h-[44px] flex-col items-start gap-0.5 rounded-lg px-3 py-2.5 text-left transition-colors',
                  thread.id === activeId
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-muted text-foreground',
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium">{thread.subject}</span>
                  {thread.unread > 0 ? (
                    <span
                      aria-hidden="true"
                      className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground"
                    >
                      {thread.unread}
                    </span>
                  ) : null}
                </span>
                <span className="text-xs text-muted-foreground">{thread.date}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Chat panel */}
      <div className="flex min-h-[420px] flex-col rounded-xl border bg-card lg:max-h-[560px]">
        <div className="flex items-center justify-between gap-2 border-b p-4">
          <h4 className="truncate font-display text-lg">{active.subject}</h4>
          <StatusChip status="Open" tone="primary" />
        </div>

        <div
          className="nice-scrollbar flex-1 space-y-4 overflow-y-auto p-4"
          aria-label={`Messages in ${active.subject}`}
        >
          {active.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex flex-col',
                message.author === 'client' ? 'items-start' : 'items-end',
              )}
            >
              <div className="mb-0.5 text-xs text-muted-foreground">
                {message.author === 'client' ? 'You' : 'Kunal'} · {message.time}
              </div>
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                  message.author === 'client'
                    ? 'rounded-tl-sm bg-muted'
                    : 'rounded-tr-sm bg-primary text-primary-foreground',
                )}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2 border-t p-3">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message about "${active.subject}"...`}
            aria-label={`Message about ${active.subject}`}
            className="min-h-[44px]"
          />
          <Button
            type="submit"
            size="icon"
            className="cta-glow h-11 w-11 shrink-0"
            aria-label="Send message"
            disabled={!draft.trim()}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </div>
  )
}
