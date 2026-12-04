'use client'

import { ArrowUpRight, PlugZap, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import {
  automationCaseStudies,
  automationHowItWorks,
  automationStats,
  poweredByTools,
  type AutomationCaseStudy,
} from '@/content/automations'
import { cn } from '@/lib/utils'

/* ------------------------------ Case study card ---------------------------- */

function AutomationCard({ caseStudy }: { caseStudy: AutomationCaseStudy }) {
  return (
    <a
      href={`#/automation-lab/${caseStudy.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`${caseStudy.title} — view workflow case study`}
    >
      <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
        <div
          className={cn(
            'relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br',
            caseStudy.gradient,
          )}
        >
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
          <span className="relative font-mono text-xl font-bold text-white/90 transition-transform duration-500 group-hover:scale-110">
            {caseStudy.glyph}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            {caseStudy.metrics[0].value} {caseStudy.metrics[0].label}
          </span>
        </div>
        <CardContent className="flex flex-col gap-3 p-5">
          <h3 className="font-display text-xl font-semibold tracking-tight">{caseStudy.title}</h3>
          <p className="font-display-italic text-sm text-primary">{caseStudy.tagline}</p>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{caseStudy.summary}</p>
          <div className="mt-1 flex flex-wrap gap-3">
            {caseStudy.metrics.slice(1, 3).map((m) => (
              <span key={m.label} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                {m.value} {m.label}
              </span>
            ))}
          </div>
          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
            View case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </CardContent>
      </Card>
    </a>
  )
}

/* ------------------------------ Automation lab ----------------------------- */

export function AutomationLabView() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 right-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="glow-blob bottom-0 left-1/4 h-48 w-48 bg-brass/15 dark:bg-bronze/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Business Workflows with{' '}
              <span className="text-primary">n8n, Zapier &amp; AI</span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              I connect your tools into workflows that run themselves — saving real hours every
              week, reliably and repeatably.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ArrowButton href="#/start-project" glow>
                Implement This Workflow
              </ArrowButton>
              <ArrowButton href="#/services/ai-automation" variant="secondary">
                About the AI Automation Service
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stat cards */}
      <section aria-label="What automation delivers" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {automationStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <Card className="card-hover h-full rounded-xl border-border">
                  <CardContent className="flex flex-col gap-1.5 p-6">
                    <span className="font-display text-2xl font-bold text-primary sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="text-sm leading-snug text-muted-foreground">{stat.label}</span>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* How it works */}
      <section aria-label="How it works">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How It Works
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-4">
            {automationHowItWorks.map((step, i) => (
              <StaggerItem key={step.step} className="relative">
                <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 font-display text-base font-bold text-fir dark:text-celadon">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight">{step.step}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
                {i < automationHowItWorks.length - 1 && (
                  <span
                    className="absolute -right-4 top-1/2 hidden h-px w-4 bg-gradient-to-r from-primary/50 to-primary/20 md:block"
                    aria-hidden="true"
                  />
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Powered by */}
      <section aria-label="Powered by" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <PlugZap className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-semibold tracking-tight">Powered By</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {poweredByTools.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="rounded-full border-primary/30 px-4 py-1.5 text-sm font-medium text-primary"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured case studies */}
      <section aria-label="Featured case studies">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Workflows that already run
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Real automations with measured results — open any one to see the exact workflow,
              inputs and outputs.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {automationCaseStudies.map((caseStudy) => (
              <StaggerItem key={caseStudy.slug}>
                <AutomationCard caseStudy={caseStudy} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
