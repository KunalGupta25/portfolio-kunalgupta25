'use client'

import { useContent } from '@/components/cms/Content'

import { ArrowLeft, Code2, ExternalLink, MessageSquareCode } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { BrowserPanel, MockChat, MockSkeleton } from '@/components/site/BrowserPanel'
import { cn } from '@/lib/utils'

/* ----------------------------- Flow chips row ----------------------------- */

function FlowChips({ project }: { project: ReturnType<typeof useContent>['allProjects'][number] }) {
  return (
    <div className="flex flex-col gap-4">
      {project.flow.map((step, i) => (
        <div key={step.label} className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-start gap-3 rounded-xl border border-border bg-card p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{step.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </div>
          </div>
          {i < project.flow.length - 1 && (
            <span
              className="hidden h-px w-8 shrink-0 bg-gradient-to-r from-primary/50 to-primary/20 sm:block"
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------ Detail view -------------------------------- */

export function ProjectDetailView({ slug }: { slug: string }) {
  const { allProjects } = useContent()
  const project = allProjects.find(p => p.slug === slug)

  if (!project) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          That project does not exist yet
        </h1>
        <p className="max-w-md text-muted-foreground">
          The project you are looking for is not in the archive. Browse all work instead.
        </p>
        <ArrowButton href="/projects">View All Projects</ArrowButton>
      </section>
    )
  }

  const isAiFlavored =
    project.category === 'AI & Automation' || project.tags.some((t) => ['RAG', 'MCP', 'AI'].includes(t))

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-16 left-1/4 h-48 w-48 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pt-14">
          <Reveal>
            <Breadcrumbs
              items={[{ label: 'Projects', href: '/projects' }, { label: project.title }]}
              className="mb-8"
            />
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {project.description}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ArrowButton href="/start-project" glow>
                Discuss a Similar Project
              </ArrowButton>
              {project.liveUrl && (
                <Button asChild variant="outline" className="h-11 rounded-lg px-5 font-medium">
                  <a href={project.liveUrl}>
                    <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                    View Live
                  </a>
                </Button>
              )}
              {project.codeUrl && (
                <Button asChild variant="ghost" className="h-11 rounded-lg px-5 font-medium">
                  <a href={project.codeUrl}>
                    <Code2 className="mr-2 h-4 w-4" aria-hidden="true" />
                    View Code
                  </a>
                </Button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Meta row */}
      <section aria-label="Project metadata" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Category', value: project.category },
            { label: 'Timeline', value: project.timeline },
            { label: 'Role', value: project.role },
          ].map((item) => (
            <Reveal key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1.5 font-medium">{item.value}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tech Stack
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="outline" className="rounded-full px-2.5 text-xs font-medium">
                  {tech}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview / Challenge / Solution */}
      <section aria-label="Case study">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Project Overview
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{project.overview}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                The Challenge
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{project.challenge}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {project.challengePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fir dark:bg-celadon" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal className="mt-12">
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              The Solution
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{project.solution}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.solutionPoints.map((point, i) => (
                <div key={point} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Screenshots */}
      <section aria-label="Screenshots" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Inside the Product
            </h2>
          </Reveal>
          <Stagger
            className={cn(
              'mt-8 grid gap-6',
              project.screenshots.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-2xl',
            )}
          >
            {project.screenshots.map((shot, i) => (
              <StaggerItem key={shot.title}>
                <figure className="flex flex-col gap-3">
                  <BrowserPanel title={shot.title}>
                    {isAiFlavored && i === 0 ? <MockChat /> : <MockSkeleton rows={3 + (i % 2)} />}
                  </BrowserPanel>
                  <figcaption className="text-sm text-muted-foreground">{shot.caption}</figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Architecture highlights */}
      <section aria-label="Architecture">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Architecture Highlights
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              The flow, end to end — every stage is an isolated step with a clear contract.
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <FlowChips project={project} />
          </Reveal>
        </div>
      </section>

      {/* Outcomes */}
      <section aria-label="Outcomes" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              What It Delivered
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <StaggerItem key={metric.label}>
                <Card className="card-hover h-full rounded-xl border-border">
                  <CardContent className="flex flex-col gap-1 p-6 text-center">
                    <span className="font-display text-3xl font-bold text-primary">{metric.value}</span>
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-8">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
            >
              <a href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to All Projects
              </a>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Similar project CTA */}
      <section aria-label="Discuss a similar project" className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6">
        <Reveal>
          <Card className="rounded-2xl border-border">
            <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary cta-glow">
                  <MessageSquareCode className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    Building something similar?
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    I can help you scope, build and ship it — fast.
                  </p>
                </div>
              </div>
              <ArrowButton href="/start-project" glow className="shrink-0">
                Discuss a Similar Project
              </ArrowButton>
            </CardContent>
          </Card>
        </Reveal>
      </section>

      <IdeaBanner />
    </>
  )
}
