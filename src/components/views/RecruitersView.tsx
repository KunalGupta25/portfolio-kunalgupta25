'use client'

import { ArrowUpRight, Award, Briefcase, Calendar, Download, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { certifications, contact, education, projects, skills } from '@/content/site'

const cvToast = () => toast.info('CV download will be live on the production site')

const featuredRecruiterProjects = projects.slice(0, 3)

function AtAGlanceRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <span className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
        <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        {label}
      </span>
      <span className="text-right text-sm font-semibold">{value}</span>
    </div>
  )
}

export function RecruitersView() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-16 left-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Recruiter Profile
            </h1>
            <p className="font-display-italic mt-3 text-xl text-primary sm:text-2xl">
              Kunal Gupta — AI &amp; Full-Stack Developer
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
              A computer science undergraduate at NIT (graduating 2027) who builds websites, AI
              applications, and automations that save real hours every week. I move fast, ship
              end-to-end, and keep quality high — from database schema to deployed product.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ArrowButton onClick={cvToast}>
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                View CV
              </ArrowButton>
              <Button
                variant="outline"
                onClick={cvToast}
                className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
              >
                Download CV
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* At a glance + skills */}
      <section className="border-t border-border/60 bg-card/40">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2">
          <Reveal>
            <Card className="rounded-xl border-border">
              <CardContent className="p-6">
                <h2 className="font-display text-2xl font-semibold tracking-tight">At a Glance</h2>
                <div className="mt-3 flex flex-col divide-y divide-border">
                  <AtAGlanceRow icon={Briefcase} label="Role" value={contact.role} />
                  <AtAGlanceRow icon={GraduationCap} label="Education" value={contact.education} />
                  <AtAGlanceRow icon={MapPin} label="Location" value={contact.location} />
                  <AtAGlanceRow icon={Calendar} label="Availability" value={contact.availability} />
                </div>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.05}>
            <Card className="h-full rounded-xl border-border">
              <CardContent className="p-6">
                <h2 className="font-display text-2xl font-semibold tracking-tight">Skills</h2>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills list">
                  {skills.map((skill) => (
                    <li key={skill}>
                      <Badge variant="outline" className="rounded-full px-3.5 py-1.5 text-xs font-medium">
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
                <Separator className="my-5" />
                <h3 className="font-display text-lg font-semibold tracking-tight">Certifications</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <Award className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Academic background
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 sm:grid-cols-2">
            {education.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="card-hover h-full rounded-xl border-border">
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
                      <Badge variant="outline" className="rounded-full px-3 font-mono text-xs">
                        {item.period}
                      </Badge>
                    </div>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-primary">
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
      </section>

      {/* Selected projects */}
      <section className="border-t border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Proof of work
            </h2>
            <p className="mt-2 text-muted-foreground">Three projects that show range — click any card for the full case study.</p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredRecruiterProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <a
                  href={`#/projects/${project.slug}`}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${project.title} — view case study`}
                >
                  <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
                    <div
                      className={`relative flex h-24 items-center justify-center overflow-hidden bg-gradient-to-br ${project.coverGradient}`}
                    >
                      <span className="font-mono text-xl font-bold text-white/90">{project.glyph}</span>
                    </div>
                    <CardContent className="flex h-full flex-col gap-2 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold tracking-tight">{project.title}</h3>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs font-medium uppercase tracking-wider text-primary">
                        {project.subtitle}
                      </p>
                      <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </CardContent>
                  </Card>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.05}>
            <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              More projects and a full case-study archive live on the{' '}
              <a href="#/projects" className="font-medium text-primary underline-offset-4 hover:underline">
                Projects page
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
