'use client'

import { useMemo, useState } from 'react'
import { Search, Star } from 'lucide-react'
import { toast } from 'sonner'

import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusChip } from '@/components/site/StatusChip'
import { adminProjects } from '@/content/admin'
import { cn } from '@/lib/utils'

type Filter = 'All' | 'Published' | 'Draft'

export function AdminProjects() {
  const [projects, setProjects] = useState(adminProjects)
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(
    () => ({
      All: projects.length,
      Published: projects.filter((p) => p.status === 'Published').length,
      Draft: projects.filter((p) => p.status === 'Draft').length,
    }),
    [projects],
  )

  const visible = projects.filter((p) => {
    const matchesFilter = filter === 'All' || p.status === filter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    return matchesFilter && matchesQuery
  })

  const toggleFeatured = (id: string, title: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)),
    )
    const nowFeatured = !projects.find((p) => p.id === id)?.featured
    toast(nowFeatured ? `Featured: ${title}` : `Unfeatured: ${title}`)
  }

  return (
    <div className="space-y-4">
      {/* Counts chips + search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by status">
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
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="pl-9"
          />
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden rounded-xl border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell>{project.category}</TableCell>
                <TableCell>
                  <button
                    type="button"
                    aria-pressed={project.featured}
                    aria-label={`${project.featured ? 'Unfeature' : 'Feature'} ${project.title}`}
                    onClick={() => toggleFeatured(project.id, project.title)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-muted"
                  >
                    <Star
                      className={cn(
                        'h-4 w-4',
                        project.featured
                          ? 'fill-brass text-brass dark:fill-celadon dark:text-celadon'
                          : 'text-muted-foreground',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </TableCell>
                <TableCell>
                  <StatusChip status={project.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">{project.updated}</TableCell>
              </TableRow>
            ))}
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                  No projects match your filters.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>

      {/* Mobile stacked cards */}
      <div className="space-y-3 md:hidden">
        {visible.map((project) => (
          <div key={project.id} className="rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{project.title}</p>
                <p className="text-xs text-muted-foreground">
                  {project.category} · Updated {project.updated}
                </p>
              </div>
              <StatusChip status={project.status} />
            </div>
            <button
              type="button"
              aria-pressed={project.featured}
              onClick={() => toggleFeatured(project.id, project.title)}
              className={cn(
                'mt-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors',
                project.featured
                  ? 'border-brass/40 bg-brass/10 text-brass dark:text-celadon'
                  : 'border-border text-muted-foreground',
              )}
            >
              <Star
                className={cn('h-3.5 w-3.5', project.featured && 'fill-brass')}
                aria-hidden="true"
              />
              {project.featured ? 'Featured' : 'Not featured'}
            </button>
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
            No projects match your filters.
          </p>
        ) : null}
      </div>
    </div>
  )
}
