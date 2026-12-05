'use client'

import { useContent } from '@/components/cms/Content'

import { Check, CircleUser, ClipboardCheck, ListChecks } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'

export function ServiceDetailView({ slug }: { slug: string }) {
  const { services } = useContent()
  const service = services.find(p => p.slug === slug)

  if (!service) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          That service does not exist
        </h1>
        <p className="max-w-md text-muted-foreground">
          Explore the services I offer to find what you need.
        </p>
        <ArrowButton href="/services">View All Services</ArrowButton>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-16 right-1/4 h-48 w-48 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10 sm:px-6 md:pt-14">
          <Reveal>
            <Breadcrumbs
              items={[{ label: 'Services', href: '/services' }, { label: service.title }]}
              className="mb-8"
            />
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary cta-glow">
              <service.icon className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {service.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton href="/start-project" glow>
                Start Your Project
              </ArrowButton>
              <ArrowButton href="/book-consultation" variant="secondary">
                Book a Consultation
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What it is + who it is for */}
      <section aria-label="About this service" className="border-t border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              What This Service Is
            </h2>
            {service.whatItIs.map((para) => (
              <p key={para} className="mt-4 leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Who This Is For
            </h2>
            <Stagger className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.whoItsFor.map((a) => (
                <StaggerItem key={a.audience}>
                  <Card className="h-full rounded-xl border-border bg-card">
                    <CardContent className="flex items-start gap-3 p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <CircleUser className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{a.audience}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{a.note}</p>
                      </div>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      {/* Deliverables */}
      <section aria-label="Deliverables" className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ListChecks className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Deliverables
              </h2>
            </div>
          </Reveal>
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Process */}
      <section aria-label="Process">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                How We Work Together
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 flex flex-col gap-4">
            {service.process.map((step, i) => (
              <Reveal key={step.title}>
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap gap-3">
            <ArrowButton href="/start-project" glow>
              Start Your Project
            </ArrowButton>
            <ArrowButton href="/book-consultation" variant="secondary">
              Book a Consultation
            </ArrowButton>
          </Reveal>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
