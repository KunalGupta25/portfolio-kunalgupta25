'use client'

import { useMemo, useState } from 'react'
import { Play, Plus } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { StatusChip } from '@/components/site/StatusChip'
import { adminAutomations } from '@/content/admin'
import { cn } from '@/lib/utils'

type Filter = 'All' | 'Published' | 'Draft'

export function AdminAutomations() {
  const [filter, setFilter] = useState<Filter>('All')

  const counts = useMemo(
    () => ({
      All: adminAutomations.length,
      Published: adminAutomations.filter((a) => a.status === 'Published').length,
      Draft: adminAutomations.filter((a) => a.status === 'Draft').length,
    }),
    [],
  )

  const visible = adminAutomations.filter((a) => filter === 'All' || a.status === filter)

  return (
    <div className="space-y-4">
      {/* Counts chips + Add Automation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter automations by status">
          {(['All', 'Published', 'Draft'] as Filter[]).map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className={cn(
                'min-h-[36px] rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                filter === status
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {status} ({counts[status]})
            </button>
          ))}
        </div>
        <Button
          size="sm"
          className="cta-glow h-9"
          onClick={() => toast.success('Automation builder opened — drag-and-drop editor ships in the live CMS (demo).')}
        >
          <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
          Add Automation
        </Button>
      </div>

      {/* Automation cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((automation) => (
          <div key={automation.id} className="card-hover rounded-xl border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h5 className="font-display text-lg leading-snug">{automation.name}</h5>
              <StatusChip status={automation.status} />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {automation.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                {automation.category}
              </span>
              <span className="text-xs text-muted-foreground">{automation.runs}</span>
              <div className="ml-auto flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 text-primary"
                  onClick={() => toast(`Manual run started: ${automation.name} (demo)`)}
                >
                  <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Run now
                </Button>
              </div>
            </div>
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground md:col-span-2">
            No automations with this status.
          </p>
        ) : null}
      </div>
    </div>
  )
}
