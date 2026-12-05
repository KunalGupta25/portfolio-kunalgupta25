'use client'

import { useContent } from '@/components/cms/Content'

import { MessageSquareCode } from 'lucide-react'
import { Reveal } from '@/components/site/Reveal'
import { ArrowButton } from '@/components/site/Buttons'

/** End-of-page CTA banner. Sage gradient in light theme, moss glow in dark. */
export function IdeaBanner() {
  const { ideaBannerCopy } = useContent()
  return (
    <Reveal className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div
        className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-mist via-card to-card px-6 py-12 text-center shadow-warm sm:px-12 dark:bg-gradient-to-br dark:from-fir/40 dark:via-card dark:to-card dark:shadow-dusk"
        role="region"
        aria-label="Contact call to action"
      >
        {/* Decorative glow blobs */}
        <div className="glow-blob -left-16 -top-16 h-56 w-56 bg-pine/20 dark:bg-brass/25" aria-hidden="true" />
        <div className="glow-blob -bottom-20 -right-10 h-64 w-64 bg-brass/20 dark:bg-mint/20" aria-hidden="true" />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary cta-glow">
              <MessageSquareCode className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {ideaBannerCopy.title}
            </h2>
          </div>
          <p className="text-muted-foreground">{ideaBannerCopy.copy}</p>
          <ArrowButton href="/start-project" glow>
            {ideaBannerCopy.cta}
          </ArrowButton>
        </div>
      </div>
    </Reveal>
  )
}
