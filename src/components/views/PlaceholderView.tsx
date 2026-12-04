'use client'

import { Construction } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/site/Reveal'

interface PlaceholderViewProps {
  /** Route name shown in the UI, e.g. "projects" */
  route: string
}

/** Graceful placeholder for routes that will be built in later phases. */
export function PlaceholderView({ route }: PlaceholderViewProps) {
  const title = route
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <section className="relative overflow-hidden">
      <div className="glow-blob -top-16 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6 md:py-32">
        <Reveal className="flex flex-col items-center gap-5">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary cta-glow">
            <Construction className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="max-w-xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            This page is coming in the next build phase
          </h1>
          <p className="max-w-md text-muted-foreground">
            The <span className="font-mono text-sm text-primary">#{`/${route}`}</span> view is on its
            way. In the meantime, explore what&apos;s already live.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="cta-glow h-11 rounded-lg px-5 font-medium">
              <a href="#/home">Back to Home</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-primary/40 px-5 font-medium text-primary hover:bg-primary/10"
            >
              <a href="#/projects">View Projects</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
