'use client'

import { ArrowUpRight, FlaskConical, GraduationCap, Hammer, Microscope, Puzzle, Workflow } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { cn } from '@/lib/utils'

/* --------------------------------- Content --------------------------------- */

const labChips = [
  { label: 'Build', icon: Hammer, note: 'Working tools, not slideware' },
  { label: 'Experiment', icon: FlaskConical, note: 'Every idea gets a hypothesis and a demo' },
  { label: 'Open', icon: Puzzle, note: 'Learnings documented and shared' },
  { label: 'Learn', icon: GraduationCap, note: 'Each experiment feeds the next project' },
]

const labSections = [
  {
    icon: Hammer,
    title: 'Hands-on AI',
    description:
      'Prompt engineering, fine-tuning studies and structured extraction, tested on real tasks and measured against real baselines.',
  },
  {
    icon: Workflow,
    title: 'MCP Tools',
    description:
      'Typed tool servers built on the Model Context Protocol: search, fetch and summarize, the plumbing behind grounded agents.',
  },
  {
    icon: FlaskConical,
    title: 'Working Demos',
    description:
      'Small but complete demos of each experiment, no screenshots of vaporware. If it is listed here, it runs.',
  },
  {
    icon: Microscope,
    title: 'Research Projects',
    description:
      'Longer investigations: retrieval quality, agentic patterns and evaluation methods, documented from hypothesis to result.',
  },
]

interface FeaturedExperiment {
  title: string
  tags: string[]
  description: string
  href: string
  gradient: string
  glyph: string
}

const featuredExperiments: FeaturedExperiment[] = [
  {
    title: 'Agentic Research Assistant',
    tags: ['RAG'],
    description:
      'An agent that researches a topic end to end, searching sources, extracting findings with per-claim citations, and assembling a structured brief.',
    href: '#/projects/agentic-research-assistant',
    gradient: 'from-brass via-bronze to-ink',
    glyph: '<research/>',
  },
  {
    title: 'Personal Knowledge Agent',
    tags: ['MCP', 'Knowledge'],
    description:
      'A personal AI agent connected to my notes, highlights and project docs through MCP, with grounded answers from my own knowledge base.',
    href: '#/projects/personal-knowledge-agent',
    gradient: 'from-bronze via-brass to-night',
    glyph: '<agent/>',
  },
  {
    title: 'AI Coding Companion',
    tags: ['Tools', 'VS Code', 'Agents'],
    description:
      'An editor-integrated assistant experiment exploring tool use and agentic coding patterns; read the write-up on the blog.',
    href: '#/blog/idea-to-prototype-ai-workflows',
    gradient: 'from-ink via-pine to-fir',
    glyph: '<companion/>',
  },
]

/* --------------------------------- AI Lab view ------------------------------ */

export function AILabView() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 left-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="glow-blob -bottom-16 right-1/4 h-48 w-48 bg-brass/15 dark:bg-bronze/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Experiments, Tools &amp;{' '}
              <span className="text-primary">Research.</span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A working lab where AI ideas get tested in the open: every experiment documented,
              every demo shippable.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-2.5" aria-label="Lab principles">
              {labChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-warm dark:shadow-dusk"
                >
                  <chip.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {chip.label}
                  <span className="hidden text-xs font-normal text-muted-foreground sm:inline">
                    {chip.note}
                  </span>
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section cards */}
      <section aria-label="What happens in the lab" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {labSections.map((section) => (
              <StaggerItem key={section.title}>
                <Card className="card-hover h-full rounded-xl border-border">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <section.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h2 className="font-display text-lg font-semibold tracking-tight">{section.title}</h2>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{section.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Featured experiments */}
      <section aria-label="Featured experiments">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Currently running in the lab
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              The experiments that graduated from notes into working projects and write-ups.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredExperiments.map((experiment) => (
              <StaggerItem key={experiment.title}>
                <a
                  href={experiment.href}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${experiment.title} — open experiment`}
                >
                  <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
                    <div
                      className={cn(
                        'relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br',
                        experiment.gradient,
                      )}
                    >
                      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
                      <span className="relative font-mono text-lg font-bold text-white transition-transform duration-500 group-hover:scale-110">
                        {experiment.glyph}
                      </span>
                    </div>
                    <CardContent className="flex flex-col gap-3 p-5">
                      <div className="flex flex-wrap gap-1.5">
                        {experiment.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="rounded-full px-2.5 text-xs font-medium"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="font-display text-lg font-semibold tracking-tight">{experiment.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{experiment.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
                        Open experiment
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </CardContent>
                  </Card>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section aria-label="Explore more" className="mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-warm sm:flex-row sm:items-center sm:p-8 dark:shadow-dusk">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Want the full archive of experiments?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The AI Experiments project page and the blog hold every documented experiment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ArrowButton href="#/projects/ai-experiments">View the Experiments Project</ArrowButton>
            <ArrowButton href="#/blog" variant="secondary">
              Read the Blog
            </ArrowButton>
          </div>
        </Reveal>
      </section>

      <IdeaBanner />
    </>
  )
}
