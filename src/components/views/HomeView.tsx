'use client'

import { useContent } from '@/components/cms/Content'

import { ArrowUpRight, Bot, Calendar, Code2, Download, Globe, Sparkles, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { cn } from '@/lib/utils'

/* ------------------------------ Hero visual ------------------------------- */

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      {/* Soft glow blobs */}
      <div className="glow-blob -top-8 -left-8 h-48 w-48 bg-pine/20 dark:bg-brass/25" />
      <div className="glow-blob -bottom-10 -right-6 h-56 w-56 bg-brass/25 dark:bg-bronze/30" />

      {/* Main gradient panel with code glyph */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-pine via-fir to-ink p-6 shadow-warm dark:from-brass dark:via-bronze dark:to-night dark:shadow-dusk sm:aspect-[5/4]">
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-white/40" />
            <span className="h-3 w-3 rounded-full bg-white/30" />
            <span className="h-3 w-3 rounded-full bg-white/20" />
          </div>
          <div className="font-mono text-6xl font-bold text-white/90 sm:text-7xl">{'</>'}</div>
          <div className="flex flex-col gap-2 font-mono text-xs leading-relaxed text-white/70">
            <span>$ npm run build-idea</span>
            <span className="text-white/85">&gt; shipping... done in 0.42s</span>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-white/90">
              <Sparkles className="h-3 w-3" /> 0 errors, 0 warnings
            </span>
          </div>
        </div>
      </div>

      {/* Floating card: AI */}
      <div className="absolute -left-4 top-8 hidden rounded-xl border border-border bg-card/95 px-4 py-3 shadow-warm backdrop-blur dark:shadow-dusk sm:flex sm:items-center sm:gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brass/15 text-brass dark:text-celadon">
          <Bot className="h-5 w-5" />
        </span>
        <div className="flex flex-col">
          <span className="text-xs font-semibold">AI Automation</span>
          <span className="text-xs text-muted-foreground">agents &amp; workflows</span>
        </div>
      </div>

      {/* Floating card: Web */}
      <div className="absolute -right-3 bottom-16 hidden rounded-xl border border-border bg-card/95 px-4 py-3 shadow-warm backdrop-blur dark:shadow-dusk sm:flex sm:items-center sm:gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-pine/15 text-pine dark:text-celadon">
          <Globe className="h-5 w-5" />
        </span>
        <div className="flex flex-col">
          <span className="text-xs font-semibold">Web Apps</span>
          <span className="text-xs text-muted-foreground">fast &amp; SEO-ready</span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ Project card ------------------------------ */

function ProjectCard({ project }: { project: ReturnType<typeof useContent>['projects'][number] }) {
  return (
    <a
      href={`/projects/${project.slug}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
      aria-label={`${project.title} — view project details`}
    >
      <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
        {/* CSS gradient cover art */}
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
              <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="text-xs font-medium uppercase tracking-wider text-primary">{project.subtitle}</p>
            </div>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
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

/* -------------------------------- Home view ------------------------------- */

export function HomeView() {
  const { heroCopy, projects, services, contact, recruiter } = useContent()
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Reveal delay={0.05}>
              <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
                {heroCopy.name}
              </h1>
              <p className="font-display-italic mt-3 text-xl text-primary sm:text-2xl">
                {heroCopy.subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
                {heroCopy.positioning}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="rounded-full px-3 py-1.5 text-xs font-medium">
                  <Calendar className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Graduating in 2027
                </Badge>
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                >
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  {contact.availability}
                </Badge>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3">
                <ArrowButton href="/start-project" glow>
                  Discuss Your Project
                </ArrowButton>
                {recruiter.cvUrl && <Button asChild variant="outline" className="h-11 rounded-lg px-5 font-medium"><a href={recruiter.cvUrl}><Download className="mr-2 h-4 w-4" aria-hidden="true" />
                    View CV
                  </a>
                </Button>}
                <Button asChild variant="ghost" className="h-11 rounded-lg px-5 font-medium">
                  <a href="/recruiters">
                    <UserRound className="mr-2 h-4 w-4" aria-hidden="true" />
                    Recruiter Profile
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:pl-6">
            <HeroIllustration />
          </Reveal>
        </div>
      </section>

      {/* Services trio */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Websites, automations and AI tools
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.slug}>
                <a
                  href={`/services/${service.slug}`}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${service.title} — learn more`}
                >
                  <Card className="card-hover h-full rounded-xl border-border">
                    <CardContent className="flex h-full flex-col gap-4 p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                          <service.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-tight">{service.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{service.tagline}</p>
                      <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Learn more
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </CardContent>
                  </Card>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Selected Work */}
      <section>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-20">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Selected Work
              </h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                Case studies with real decisions and trade-offs — from business websites to grounded AI platforms.
              </p>
            </div>
            <Button asChild variant="outline" className="h-11 rounded-lg px-5 font-medium">
              <a href="/projects">
                <Code2 className="mr-2 h-4 w-4" aria-hidden="true" />
                View All Projects
              </a>
            </Button>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
