'use client'

import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Crumb {
  label: string
  /** Hash route, e.g. "#/projects". Omit for the current page. */
  href?: string
}

interface BreadcrumbsProps {
  items: Crumb[]
  className?: string
}

/** Breadcrumb trail for detail views. Last item is the current page (no link). */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-1 text-sm', className)}>
      <a
        href="#/home"
        className="flex h-8 min-w-8 items-center gap-1 rounded px-1.5 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Home"
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1">
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden="true" />
          {item.href ? (
            <a
              href={item.href}
              className="rounded px-1.5 py-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ) : (
            <span className="px-1.5 py-1 font-medium text-foreground" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
