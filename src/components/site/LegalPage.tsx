'use client'

import { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { Reveal } from '@/components/site/Reveal'
import { cn } from '@/lib/utils'

/* --------------------------------- Types ---------------------------------- */

export interface LegalSectionData {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

interface LegalPageProps {
  title: string
  updated: string
  sections: LegalSectionData[]
}

/* ------------------------------- Legal page ------------------------------- */

/**
 * Shared layout for Privacy Policy and Terms of Service:
 * sticky "On this page" side nav (with scroll-spy) + editorial content sections.
 */
export function LegalPage({ title, updated, sections }: LegalPageProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )
    for (const section of sections) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [sections])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-24 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-6xl px-4 pb-8 pt-14 sm:px-6 md:pb-10 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
              Last updated: {updated}
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label={`${title} content`}>
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Side nav — sticky on desktop, inline list on mobile */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="On this page">
              <h2 className="hidden text-xs font-semibold uppercase tracking-widest text-muted-foreground lg:block">
                On this page
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      aria-current={activeId === section.id ? 'true' : undefined}
                      className={cn(
                        'rounded-lg px-3 py-1.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-full lg:border-l-2 lg:px-3 lg:py-2',
                        activeId === section.id
                          ? 'border-primary bg-primary/5 font-medium text-primary'
                          : 'border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                      )}
                    >
                      <span className="mr-1.5 hidden text-xs text-muted-foreground/60 tabular-nums lg:inline">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Sections */}
          <div className="flex flex-col gap-10">
            {sections.map((section) => (
              <Reveal key={section.id}>
                <article id={section.id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {section.title}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet.slice(0, 40)} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed text-muted-foreground">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
