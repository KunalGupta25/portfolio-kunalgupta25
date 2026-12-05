'use client'

import { useContent } from '@/components/cms/Content'

import { Mail, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Footer({ className }: { className?: string }) {
  const { contact, footerQuickLinks, footerServiceLinks, heroCopy } = useContent()
  return (
    <footer className={cn('mt-auto border-t border-border/70 bg-card/50', className)}>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <a href="/" className="flex items-center gap-2.5" aria-label="kunalgupta25.me home">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-pine to-fir font-mono text-[13px] font-bold text-white dark:from-brass dark:to-bronze"
              aria-hidden="true"
            >
              {'</>'}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-mono text-sm font-semibold tracking-tight">kunalgupta25.me</span>
              <span className="font-display-italic text-xs text-muted-foreground">/ LazyHuman</span>
            </span>
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {heroCopy.subtitle}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            Built by a proud LazyHuman
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="flex flex-col gap-2">
          <h3 className="eyebrow mb-1">Quick Links</h3>
          {footerQuickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] py-2 text-sm text-muted-foreground transition-colors hover:text-primary md:min-h-0 md:py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Services + contact */}
        <div className="flex flex-col gap-2">
          <h3 className="eyebrow mb-1">Services</h3>
          {footerServiceLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] py-2 text-sm text-muted-foreground transition-colors hover:text-primary md:min-h-0 md:py-0.5"
            >
              {link.label}
            </a>
          ))}
          <h3 className="eyebrow mb-1 mt-4">Contact</h3>
          {contact.email && <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 py-1 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {contact.email}
          </a>}
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <span>&copy; {new Date().getFullYear()} {heroCopy.name}. All rights reserved.</span>
          <span className="font-display-italic">Lazy by choice, productive by design.</span>
        </div>
      </div>
    </footer>
  )
}
