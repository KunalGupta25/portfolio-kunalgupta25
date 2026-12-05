'use client'

import { useContent } from '@/components/cms/Content'

import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, SearchX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { cn } from '@/lib/utils'

type ProjectCategory = ReturnType<typeof useContent>['allProjects'][number]['category']
type Filter = 'All Projects' | ProjectCategory

const filters: Filter[] = ['All Projects', 'AI & Automation', 'Web Apps', 'Tools & Productivity']

/* ------------------------------ Project card ------------------------------ */

function ProjectGridCard({ project }: { project: ReturnType<typeof useContent>['allProjects'][number] }) {
  return (
    <a
      href={`/projects/${project.slug}`}
      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`${project.title} — view project details`}
    >
      <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
        <div
          className={cn(
            'relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br',
            project.coverGradient,
          )}
        >
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
          <span className="relative font-mono text-2xl font-bold text-white/90 transition-transform duration-500 group-hover:scale-110">
            {project.glyph}
          </span>
        </div>
        <CardContent className="flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {project.category}
              </p>
              <h2 className="font-display text-xl font-semibold tracking-tight">{project.title}</h2>
            </div>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-full px-2.5 text-xs font-medium">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </a>
  )
}

/* -------------------------------- Projects view ---------------------------- */

export function ProjectsView() {
  const { headings, allProjects } = useContent()
  const [filter, setFilter] = useState<Filter>('All Projects')
  const [query, setQuery] = useState('')
  const counts = Object.fromEntries(filters.map(f => [f, f === 'All Projects' ? allProjects.length : allProjects.filter(p => p.category === f).length]))

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allProjects.filter((p) => {
      const matchesFilter = filter === 'All Projects' || p.category === filter
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      return matchesFilter && matchesQuery
    })
  }, [allProjects, filter, query])

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-14 sm:px-6 md:pb-14 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{headings.projects.heading}</h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">{headings.projects.intro}</p>
          </Reveal>
        </div>
      </section>

      {/* Filters */}
      <section aria-label="Project filters" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {filters.map((f) => (
              <Button
                key={f}
                variant={filter === f ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  'h-11 rounded-full px-4 text-sm font-medium',
                  filter !== f && 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {f}
                <span
                  className={cn(
                    'ml-1.5 rounded-full px-1.5 text-xs font-semibold',
                    filter === f ? 'bg-white/20 dark:bg-white/15' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {counts[f]}
                </span>
              </Button>
            ))}
          </div>
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or tag..."
              aria-label="Search projects"
              className="h-11 rounded-full bg-background pl-9"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section aria-label="Project list">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          {visible.length === 0 ? (
            <Reveal className="flex flex-col items-center gap-4 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <SearchX className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-semibold">No projects match your search</h2>
              <p className="max-w-sm text-muted-foreground">
                Try a different keyword or clear the category filter to browse everything.
              </p>
              <Button
                variant="outline"
                className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
                onClick={() => {
                  setFilter('All Projects')
                  setQuery('')
                }}
              >
                Reset Filters
              </Button>
            </Reveal>
          ) : (
            <Stagger key={`${filter}-${query}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((project) => (
                <StaggerItem key={project.slug}>
                  <ProjectGridCard project={project} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
