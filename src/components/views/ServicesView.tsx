'use client'

import { ArrowUpRight, Compass, Handshake, Workflow } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { serviceDetails } from '@/content/services-detail'
import { contact } from '@/content/site'

/* -------------------------------- Principles ------------------------------- */

const principles = [
  {
    icon: Compass,
    title: 'Practical & Outcome-Driven',
    description:
      'No tech for tech\u2019s sake. Every build starts from a business outcome — hours saved, leads won, friction removed.',
  },
  {
    icon: Workflow,
    title: 'End-to-End Execution',
    description:
      'From scoping to design, build, deployment and handover — one person accountable for the whole result.',
  },
  {
    icon: Handshake,
    title: 'Flexible & Collaborative',
    description:
      'Work with you, your team, or under your (white-)label — whatever fits how you operate.',
  },
]

/* -------------------------------- Services view ---------------------------- */

export function ServicesView() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 left-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Services I Offer —{' '}
              <span className="text-primary">Build, Automate, and Scale Your Work.</span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Focused engagements with clear deliverables — from a fast business website to an
              automation that runs itself.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Service cards */}
      <section aria-label="Service list">
        <div className="mx-auto w-full max-w-6xl px-4 pb-6 sm:px-6">
          <Stagger className="grid gap-6 md:grid-cols-3">
            {serviceDetails.map((service) => (
              <StaggerItem key={service.slug}>
                <a
                  href={`#/services/${service.slug}`}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${service.title} — view service details`}
                >
                  <Card className="card-hover h-full rounded-xl border-border">
                    <CardContent className="flex h-full flex-col gap-4 p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                          <service.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h2 className="font-display text-lg font-semibold tracking-tight">{service.title}</h2>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {service.whoItsFor.slice(0, 3).map((a) => (
                          <Badge
                            key={a.audience}
                            variant="outline"
                            className="rounded-full px-2.5 text-xs font-medium"
                          >
                            {a.audience}
                          </Badge>
                        ))}
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
                        View details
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

      {/* Principles */}
      <section aria-label="Working principles" className="mt-12 border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Principles behind every engagement
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <Card className="h-full rounded-xl border-border bg-background/60">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <p.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-tight">{p.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA row */}
      <section aria-label="Get started" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-warm sm:flex-row sm:items-center sm:p-8 dark:shadow-dusk">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Not sure which service fits?
            </h2>
            <p className="mt-2 max-w-lg text-muted-foreground">
              Tell me about your project and I will recommend the shortest path to the outcome —
              or email me directly at{' '}
              <a href={`mailto:${contact.email}`} className="font-medium text-primary hover:underline">
                {contact.email}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ArrowButton href="#/start-project" glow>
              Start Your Project
            </ArrowButton>
            <ArrowButton href="#/book-consultation" variant="secondary">
              Book a Consultation
            </ArrowButton>
          </div>
        </Reveal>
      </section>

      <IdeaBanner />
    </>
  )
}
