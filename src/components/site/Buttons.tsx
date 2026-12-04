'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ArrowButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  /** Adds the brass CTA glow in dark theme (and subtle warm shadow in light) */
  glow?: boolean
  ariaLabel?: string
}

/** Shared CTA button with trailing arrow icon. Renders an anchor when href is provided. */
export function ArrowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  glow = false,
  ariaLabel,
}: ArrowButtonProps) {
  const variants = {
    primary: 'cta-glow' + (glow ? '' : ''),
    secondary: '',
    ghost: '',
  } as const

  return (
    <Button
      asChild={Boolean(href)}
      variant={variant === 'primary' ? 'default' : variant}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        'group h-11 min-w-[44px] rounded-lg px-5 font-medium',
        variants[variant],
        variant === 'secondary' && 'border-primary/40 hover:bg-primary/10',
        variant === 'ghost' && 'text-foreground/80 hover:bg-foreground/5',
        className,
      )}
    >
      {href ? (
        <a href={href}>
          {children}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      ) : (
        <>
          {children}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </>
      )}
    </Button>
  )
}
