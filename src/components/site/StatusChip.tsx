'use client'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type ChipTone = 'neutral' | 'amber' | 'green' | 'brass' | 'red' | 'primary'

const toneClasses: Record<ChipTone, string> = {
  neutral: 'border-border bg-muted text-muted-foreground',
  amber: 'border-amber-600/30 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:text-amber-300',
  green:
    'border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-300',
  brass:
    'border-brass/40 bg-brass/10 text-brass dark:border-brass/40 dark:text-celadon',
  red: 'border-red-600/30 bg-red-500/10 text-red-700 dark:border-red-400/30 dark:text-red-300',
  primary: 'border-primary/30 bg-primary/10 text-primary',
}

/** Maps a status label to a palette tone (used across portal + admin tables). */
export function statusTone(status: string): ChipTone {
  const key = status.trim().toLowerCase()
  switch (key) {
    case 'approved':
    case 'paid':
    case 'complete':
    case 'completed':
    case 'won':
    case 'published':
    case 'confirmed':
    case 'sent':
      return 'green'
    case 'for review':
    case 'change requested':
    case 'pending':
    case 'scheduled':
    case 'new':
    case 'upcoming':
    case 'awaiting approval':
      return 'amber'
    case 'in review':
    case 'review':
    case 'qualified':
    case 'unread':
      return 'brass'
    case 'lost':
    case 'overdue':
    case 'failed':
      return 'red'
    case 'in progress':
    case 'latest':
    case 'running':
      return 'primary'
    default:
      return 'neutral'
  }
}

interface StatusChipProps {
  status: string
  tone?: ChipTone
  className?: string
}

/** Colored status chip for dashboard tables and cards. */
export function StatusChip({ status, tone, className }: StatusChipProps) {
  return (
    <Badge variant="outline" className={cn(toneClasses[tone ?? statusTone(status)], className)}>
      {status}
    </Badge>
  )
}
