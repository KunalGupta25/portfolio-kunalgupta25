'use client'

import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BrowserPanelProps {
  /** Address bar label, e.g. "plexi.study / workspace" */
  title: string
  children?: React.ReactNode
  className?: string
}

/**
 * CSS-built browser chrome frame used for screenshot placeholder panels.
 * Content is arbitrary children so each view can mock its own UI.
 */
export function BrowserPanel({ title, children, className }: BrowserPanelProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-card shadow-warm dark:shadow-dusk',
        className,
      )}
      role="img"
      aria-label={`Screenshot placeholder: ${title}`}
    >
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-fir/70 dark:bg-celadon/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-brass/70 dark:bg-brass/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60 dark:bg-bronze/80" />
        </span>
        <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
          <Lock className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span className="truncate">{title}</span>
        </span>
      </div>
      {/* Content area */}
      <div className="bg-background/60 p-4">{children}</div>
    </div>
  )
}

/** Generic skeleton mock content for screenshot panels. */
export function MockSkeleton({ rows = 3, wide = true }: { rows?: number; wide?: boolean }) {
  return (
    <div className="flex flex-col gap-2.5" aria-hidden="true">
      <div className={cn('h-4 w-1/3 rounded bg-primary/20', !wide && 'w-1/2')} />
      <div className="h-2 w-full rounded bg-border" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1.5">
          <div className="h-2 rounded bg-border" style={{ width: `${92 - i * 14}%` }} />
          <div className="h-2 rounded bg-border" style={{ width: `${78 - i * 10}%` }} />
        </div>
      ))}
      <div className="mt-1 flex gap-2">
        <span className="h-6 w-16 rounded bg-primary/25" />
        <span className="h-6 w-16 rounded bg-border" />
      </div>
    </div>
  )
}

/** Chat-style mock content (bubbles + citation chips) for AI product panels. */
export function MockChat() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      <div className="ml-auto w-3/5 rounded-lg rounded-br-sm bg-primary/15 px-3 py-2 text-xs leading-snug">
        Explain chapter 3 with references to my notes
      </div>
      <div className="flex max-w-[85%] flex-col gap-1.5 rounded-lg rounded-bl-sm border border-border bg-card px-3 py-2">
        <div className="h-2 w-full rounded bg-border" />
        <div className="h-2 w-4/5 rounded bg-border" />
        <div className="mt-1 flex gap-1.5">
          <span className="h-4 w-14 rounded-full bg-brass/20 text-[9px] leading-4 text-center font-mono text-brass dark:text-celadon">
            p.12
          </span>
          <span className="h-4 w-14 rounded-full bg-pine/15 text-[9px] leading-4 text-center font-mono text-fir dark:text-celadon">
            p.14
          </span>
        </div>
      </div>
      <div className="flex gap-1.5">
        <span className="h-6 w-20 rounded-full bg-primary/25" />
        <span className="h-6 w-20 rounded-full border border-border bg-background" />
      </div>
    </div>
  )
}
