'use client'

import { useContent } from '@/components/cms/Content'

import { useState } from 'react'
import { Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/providers'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn('h-11 w-11 rounded-lg text-foreground/80 hover:bg-foreground/5', className)}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle theme"
    >
      {/* Icons swap via the .dark class so there is no hydration mismatch */}
      <Sun className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </Button>
  )
}

function BrandGlyph() {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pine to-fir font-mono text-[13px] font-bold text-white shadow-warm dark:from-brass dark:to-bronze dark:shadow-dusk"
      aria-hidden="true"
    >
      {'</>'}
    </span>
  )
}

export function Navbar() {
  const { navLinks } = useContent()
  const path = usePathname()
  const active = path.split('/')[1]
  const [open, setOpen] = useState(false)

  const linkCls = (href: string) => {
    const seg = href.replace('/', '')
    const isActive = seg === active
    return cn(
      'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'text-primary'
        : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground',
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a href="/" className="flex items-center gap-2.5" aria-label="kunalgupta25.me home">
          <BrandGlyph />
          <span className="flex flex-col leading-tight">
            <span className="font-mono text-sm font-semibold tracking-tight">kunalgupta25.me</span>
            <span className="font-display-italic text-xs text-muted-foreground">/ LazyHuman</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkCls(link.href)} aria-current={link.href.replace('/', '') === active ? 'page' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild className="cta-glow h-11 rounded-lg px-4 font-medium">
            <a href="/start-project">Discuss Your Project</a>
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-11 w-11 rounded-lg" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left">
                  <BrandGlyph />
                  <span className="font-mono text-sm font-semibold">kunalgupta25.me</span>
                </SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col gap-1 px-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors',
                        link.href.replace('/', '') === active
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground/75 hover:bg-foreground/5 hover:text-foreground',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 px-2">
                <Button asChild className="cta-glow h-11 w-full rounded-lg font-medium">
                  <a href="/start-project" onClick={() => setOpen(false)}>
                    Discuss Your Project
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
