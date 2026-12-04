'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { CalendarDays } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StatusChip } from '@/components/site/StatusChip'
import { portalFiles, portalFeedback, portalProjects } from '@/content/portal'
import { cn } from '@/lib/utils'

export function PortalProjects() {
  const [projectId, setProjectId] = useState(portalProjects[0].id)
  const project = portalProjects.find((p) => p.id === projectId) ?? portalProjects[0]
  const [tasks, setTasks] = useState(() =>
    portalProjects.map((p) => ({ id: p.id, tasks: p.tasks.map((t) => ({ ...t })) })),
  )

  const projectTasks =
    tasks.find((t) => t.id === projectId)?.tasks ?? project.tasks
  const projectFiles = portalFiles.filter((f) => f.projectId === projectId)

  const toggleTask = (taskId: string, done: boolean) => {
    setTasks((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, done } : t)) }
          : p,
      ),
    )
  }

  return (
    <div className="space-y-5">
      {/* Project selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Select value={projectId} onValueChange={setProjectId}>
          <SelectTrigger className="h-10 w-full max-w-sm" aria-label="Select project">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            {portalProjects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <StatusChip status={project.status} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
          <TabsTrigger value="approvals">Approvals</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid gap-4 lg:grid-cols-[1fr,320px]">
            <div className="rounded-xl border bg-card p-5">
              <h4 className="font-display text-lg">Project Summary</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Started</dt>
                  <dd className="font-medium">{project.started}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="mt-1">
                    <StatusChip status={project.status} />
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-xl border bg-card p-5">
              <h4 className="font-display text-lg">Project Progress</h4>
              <p className="mt-2 font-display text-4xl text-primary">{project.progress}%</p>
              <Progress
                value={project.progress}
                className="mt-3 h-2"
                aria-label={`${project.name} progress ${project.progress}%`}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                {project.milestonesDone} of {project.milestonesTotal} milestones complete
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border bg-card p-5">
            <h4 className="font-display text-lg">Timeline</h4>
            <ul className="mt-3 divide-y">
              {project.timeline.map((step) => (
                <li
                  key={step.stage}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-2 w-2 shrink-0 rounded-full',
                        step.status === 'Complete'
                          ? 'bg-emerald-500'
                          : step.status === 'In Progress'
                            ? 'bg-primary'
                            : 'bg-muted-foreground/40',
                      )}
                    />
                    <div>
                      <p className="text-sm font-medium">{step.stage}</p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <CalendarDays className="h-3 w-3" aria-hidden="true" />
                        {step.date}
                      </p>
                    </div>
                  </div>
                  <StatusChip status={step.status} />
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        {/* Tasks */}
        <TabsContent value="tasks" className="mt-4">
          <div className="rounded-xl border bg-card p-5">
            <h4 className="font-display text-lg">Tasks</h4>
            <ul className="mt-3 space-y-1">
              {projectTasks.map((task) => (
                <li key={task.id}>
                  <label
                    className={cn(
                      'flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted',
                      task.done && 'text-muted-foreground',
                    )}
                  >
                    <Checkbox
                      checked={task.done}
                      onCheckedChange={(v) => toggleTask(task.id, v === true)}
                      aria-label={task.label}
                    />
                    <span className={cn('text-sm', task.done && 'line-through')}>
                      {task.label}
                    </span>
                    {task.due ? (
                      <span className="ml-auto text-xs text-muted-foreground">Due {task.due}</span>
                    ) : null}
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              {projectTasks.filter((t) => t.done).length} of {projectTasks.length} tasks complete
            </p>
          </div>
        </TabsContent>

        {/* Files (lightweight) */}
        <TabsContent value="files" className="mt-4">
          <div className="rounded-xl border bg-card p-5">
            <h4 className="font-display text-lg">Recent Files</h4>
            <p className="mt-1 text-xs text-muted-foreground">
              A quick view — the full deliverables list lives under Files.
            </p>
            <ul className="mt-3 divide-y">
              {projectFiles.map((file) => (
                <li
                  key={file.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.type}
                      {file.size ? ` · ${file.size}` : ''} · Updated {file.updated}
                    </p>
                  </div>
                  <StatusChip status={file.status} />
                </li>
              ))}
              {projectFiles.length === 0 ? (
                <li className="py-3 text-sm text-muted-foreground">No files yet.</li>
              ) : null}
            </ul>
          </div>
        </TabsContent>

        {/* Feedback (lightweight) */}
        <TabsContent value="feedback" className="mt-4">
          <div className="rounded-xl border bg-card p-5">
            <h4 className="font-display text-lg">Latest Feedback</h4>
            <ul className="mt-3 divide-y">
              {portalFeedback.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {item.item}
                      {item.version ? (
                        <span className="ml-2 text-xs text-muted-foreground">{item.version}</span>
                      ) : null}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusChip status={item.status} />
                    <span className="text-xs text-muted-foreground">{item.comments} comments</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        {/* Approvals (lightweight) */}
        <TabsContent value="approvals" className="mt-4">
          <div className="rounded-xl border bg-card p-5">
            <h4 className="font-display text-lg">Approvals</h4>
            <p className="mt-1 text-xs text-muted-foreground">
              Quick actions for items waiting on your sign-off.
            </p>
            <ul className="mt-3 divide-y">
              {portalProjects
                .find((p) => p.id === projectId)
                ?.tasks.slice(0, 3)
                .map((task) => (
                  <li
                    key={task.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{task.label}</p>
                      <p className="text-xs text-muted-foreground">Due {task.due}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-9"
                        onClick={() => toast.success(`Approved: ${task.label}`)}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-9"
                        onClick={() => toast(`Change request sent for: ${task.label}`)}
                      >
                        Request changes
                      </Button>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
