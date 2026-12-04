'use client'

import { CheckCircle2, FileText, FolderKanban, Mail, Receipt } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { StatusChip } from '@/components/site/StatusChip'
import { portalProjects } from '@/content/portal'

const statTiles = [
  { label: 'Active Projects', value: '2', icon: FolderKanban },
  { label: 'Pending Approvals', value: '3', icon: CheckCircle2 },
  { label: 'Open Invoices', value: '1', icon: Receipt },
  { label: 'Unread Messages', value: '2', icon: Mail },
]

interface PortalDashboardProps {
  onOpenProjects: () => void
}

export function PortalDashboard({ onOpenProjects }: PortalDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h3 className="font-display text-2xl md:text-3xl">Good afternoon, Acme Co.</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Here is what is happening across your projects today.
        </p>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {statTiles.map((tile) => {
          const Icon = tile.icon
          return (
            <div key={tile.label} className="rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {tile.label}
                </p>
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-3xl">{tile.value}</p>
            </div>
          )
        })}
      </div>

      {/* Your Projects */}
      <div>
        <div className="flex items-center justify-between">
          <h4 className="font-display text-xl">Your Projects</h4>
          <Button variant="ghost" size="sm" onClick={onOpenProjects} className="text-primary">
            Open workspace
          </Button>
        </div>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          {portalProjects.map((project) => (
            <div key={project.id} className="card-hover rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10"
                  >
                    <FileText className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">{project.name}</p>
                    <p className="text-xs text-muted-foreground">Started {project.started}</p>
                  </div>
                </div>
                <StatusChip status={project.status} />
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold text-primary">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="mt-2 h-2" aria-label={`${project.name} progress ${project.progress}%`} />
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 h-9"
                onClick={onOpenProjects}
              >
                Open workspace
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
