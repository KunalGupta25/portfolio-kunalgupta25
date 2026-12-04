'use client'

import { Award, GraduationCap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { certifications, education, skills, values } from '@/content/site'

export function AboutView() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 right-0 h-64 w-64 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-20">
          <Reveal>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Hi, I&apos;m Kunal Gupta
            </h1>
            <p className="font-display-italic mt-4 text-xl text-primary sm:text-2xl">
              I build software that removes repetitive work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* My Story */}
      <section className="border-t border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="max-w-2xl">
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
              I&apos;m a computer science undergraduate graduating in 2027, with a keen interest in AI,
              web development, and practical automation. I focus on improving quality and impact —
              shipping software that is genuinely useful, not just impressive on paper. Whether it&apos;s
              a business website that converts, an AI product grounded in real data, or an automation
              that saves a team hours every week, I care about outcomes.
            </p>
            <p className="font-display-italic mt-4 text-lg text-foreground/80">
              I&apos;m happily lazy about repetitive work — which is exactly why I automate it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Education timeline */}
      <section>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Where I&apos;ve studied
            </h2>
          </Reveal>
          <div className="relative mt-10 max-w-2xl">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border" aria-hidden="true" />
            <Stagger className="flex flex-col gap-8">
              {education.map((item) => (
                <StaggerItem key={item.title} className="relative pl-10">
                  <span
                    className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background"
                    aria-hidden="true"
                  />
                  <Card className="card-hover rounded-xl border-border">
                    <CardContent className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
                        <Badge variant="outline" className="rounded-full px-3 font-mono text-xs">
                          {item.period}
                        </Badge>
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-primary">
                        <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {item.institution}
                      </p>
                      {item.detail && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                      )}
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Tools I work with
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Skills list">
              {skills.map((skill) => (
                <li key={skill}>
                  <Badge
                    variant="outline"
                    className="min-h-[36px] rounded-full border-border px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Certifications + Values */}
      <section>
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-5 lg:gap-16">
          {/* Certifications */}
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                Verified learning
              </h2>
            </Reveal>
            <Stagger className="mt-8 flex flex-col gap-3">
              {certifications.map((cert) => (
                <StaggerItem key={cert}>
                  <Card className="card-hover rounded-xl border-border">
                    <CardContent className="flex items-center gap-3 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium">{cert}</span>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Values */}
          <div className="lg:col-span-3">
            <Reveal>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                How I approach work
              </h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-6 sm:grid-cols-3">
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <Card className="card-hover h-full rounded-xl border-border">
                    <CardContent className="flex h-full flex-col gap-3 p-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <value.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-tight">{value.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
