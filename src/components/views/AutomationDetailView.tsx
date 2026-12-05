'use client'

import { useContent } from '@/components/cms/Content'

import { ArrowLeft, Check, Inbox, SendHorizontal, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { cn } from '@/lib/utils'

export function AutomationDetailView({ slug }: { slug: string }) {
  const { automationCaseStudies } = useContent()
  const study = automationCaseStudies.find(p => p.slug === slug)

  if (!study) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          That workflow case study does not exist
        </h1>
        <p className="max-w-md text-muted-foreground">
          Browse the Automation Lab to see the workflows I have shipped.
        </p>
        <ArrowButton href="/automation-lab">Back to Automation Lab</ArrowButton>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-16 left-1/4 h-48 w-48 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10 sm:px-6 md:pt-14">
          <Reveal>
            <Breadcrumbs
              items={[
                { label: 'Automation Lab', href: '/automation-lab' },
                { label: study.title },
              ]}
              className="mb-8"
            />
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {study.title}
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {study.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-5 flex flex-wrap gap-2">
              {study.tools.map((tool) => (
                <Badge
                  key={tool}
                  variant="outline"
                  className="rounded-full border-primary/30 px-3 py-1 text-xs font-medium text-primary"
                >
                  {tool}
                </Badge>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton href="/start-project" glow>
                Implement This Workflow
              </ArrowButton>
              <ArrowButton href="/contact" variant="secondary">
                Discuss Your Use Case
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Summary + metrics */}
      <section aria-label="Summary and metrics" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-12">
          <Reveal>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">{study.summary}</p>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {study.metrics.map((metric) => (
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
        </div>
      </section>

      {/* Workflow at a glance */}
      <section aria-label="Workflow diagram">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              The Workflow at a Glance
            </h2>
          </Reveal>
          <Reveal className="mt-8">
            <ol className="grid gap-4 md:grid-cols-4" aria-label="Workflow steps">
              {study.workflow.map((step, i) => (
                <li key={step.label} className="relative flex flex-col">
                  <div className="flex h-full flex-col gap-2.5 rounded-xl border border-border bg-card p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 font-display text-base font-bold text-primary">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{step.label}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                  </div>
                  {i < study.workflow.length - 1 && (
                    <span
                      className="absolute -right-4 top-1/2 hidden h-px w-4 bg-gradient-to-r from-primary/50 to-primary/20 md:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Inputs / Outputs */}
      <section aria-label="Inputs and outputs" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
          <Reveal>
            <Card className="h-full rounded-xl border-border bg-background/60">
              <CardContent className="flex flex-col gap-4 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Inbox className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight">Inputs</h3>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {study.inputs.map((input) => (
                    <li key={input} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {input}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.05}>
            <Card className="h-full rounded-xl border-border bg-background/60">
              <CardContent className="flex flex-col gap-4 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <SendHorizontal className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight">Outputs</h3>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {study.outputs.map((output) => (
                    <li key={output} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                      {output}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section aria-label="Benefits">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                What This Workflow Gives You
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {study.benefits.map((benefit, i) => (
              <Reveal key={benefit} delay={i * 0.04}>
                <div
                  className={cn(
                    'flex items-start gap-3 rounded-xl border border-border bg-card p-4',
                  )}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed">{benefit}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
            >
              <a href="/automation-lab">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to Automation Lab
              </a>
            </Button>
          </Reveal>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
