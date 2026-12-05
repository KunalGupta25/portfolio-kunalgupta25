'use client'

import type { BlogPost } from '@/content/blog'
import { useContent } from '@/components/cms/Content'

import { ArrowLeft, BookOpenText, CalendarDays, Clock3, Eye, ListTree } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { cn } from '@/lib/utils'

/* ------------------------------- Body section ------------------------------ */

function ArticleSection({ section }: { section: BlogPost['body'][number] }) {
  return (
    <section id={`section-${section.id}`} className="scroll-mt-28" aria-labelledby={`heading-${section.id}`}>
      <h2
        id={`heading-${section.id}`}
        className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {section.heading}
      </h2>
      {section.paragraphs.map((para) => (
        <p key={para} className="mt-4 leading-relaxed text-muted-foreground">
          {para}
        </p>
      ))}
      {section.bullets && (
        <ul className="mt-4 flex flex-col gap-2.5 rounded-xl border border-border bg-card p-5">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ------------------------------ Detail view -------------------------------- */

export function BlogDetailView({ slug }: { slug: string }) {
  const { blogPosts } = useContent()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          That article does not exist
        </h1>
        <p className="max-w-md text-muted-foreground">
          Head back to the blog to browse everything I have written.
        </p>
        <ArrowButton href="/blog">Back to Blog</ArrowButton>
      </section>
    )
  }

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(`section-${sectionId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-16 left-1/3 h-48 w-48 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-10 sm:px-6 md:pt-14">
          <Reveal>
            <Breadcrumbs
              items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
              className="mb-8"
            />
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="rounded-full border-primary/30 px-3 py-1 text-xs font-semibold text-primary"
              >
                {post.category}
              </Badge>
              {post.featured && (
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                >
                  Featured
                </Badge>
              )}
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {post.readTime}
              </span>
              {post.views && (
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  {post.views} views
                </span>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pine to-fir font-display text-sm font-bold text-white dark:from-brass dark:to-bronze"
                aria-hidden="true"
              >
                KG
              </span>
              <div className="flex flex-wrap items-center gap-x-2 text-sm">
                <span className="font-semibold">Kunal Gupta</span>
                <span className="text-muted-foreground" aria-hidden="true">
                  ·
                </span>
                <span className="text-muted-foreground">AI &amp; Full-Stack Developer</span>
                <span className="text-muted-foreground" aria-hidden="true">
                  ·
                </span>
                <span className="text-muted-foreground">{post.category}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Article */}
      <article aria-label="Article body" className="border-t border-border/60">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 md:py-16">
          {/* Overview */}
          <Reveal>
            <p className="mt-3 text-lg leading-relaxed">{post.overview}</p>
          </Reveal>

          {/* Table of contents */}
          <Reveal className="mt-8">
            <Card className="rounded-xl border-border bg-card/60">
              <CardContent className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ListTree className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-lg font-semibold tracking-tight">Table of Contents</h2>
                </div>
                <ol className="flex flex-col gap-1.5 pl-0.5">
                  {post.body.map((section, i) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className="flex h-9 w-full items-center gap-2.5 rounded px-2 text-left text-sm text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground"
                      >
                        <span className="font-mono text-xs text-primary">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {section.heading}
                      </button>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </Reveal>

          {/* What you'll learn */}
          <Reveal className="mt-8">
            <div className="rounded-xl border border-primary/25 bg-primary/5 p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <BookOpenText className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-lg font-semibold tracking-tight">What you&apos;ll learn</h2>
              </div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {post.whatYouLearn.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Workflow steps (flagship) */}
          {post.flowTitle && post.flowSteps && (
            <Reveal className="mt-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {post.flowTitle}
              </h2>
              <Stagger className="mt-6 flex flex-col gap-3">
                {post.flowSteps.map((step, i) => (
                  <StaggerItem key={step}>
                    <div
                      className={cn(
                        'flex items-center gap-4 rounded-xl border border-border bg-card p-4',
                      )}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-base font-bold text-primary">
                        {i + 1}
                      </span>
                      <p className="font-medium">{step}</p>
                      {i < post.flowSteps!.length - 1 && (
                        <span
                          className="ml-auto hidden h-px w-6 bg-gradient-to-r from-primary/50 to-primary/20 sm:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          )}

          {/* Body */}
          <div className="mt-12 flex flex-col gap-10">
            {post.body.map((section) => (
              <ArticleSection key={section.id} section={section} />
            ))}
          </div>

          {/* Lessons learned */}
          <Reveal className="mt-12">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-warm sm:p-8 dark:shadow-dusk">
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Lessons Learned
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {post.lessons.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    {lesson}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
            >
              <a href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to Blog
              </a>
            </Button>
          </Reveal>
        </div>
      </article>

      <IdeaBanner />
    </>
  )
}
