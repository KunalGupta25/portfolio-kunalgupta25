'use client'

import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  FileCheck2,
  FolderKanban,
  LifeBuoy,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Receipt,
} from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { cn } from '@/lib/utils'
import { portalFeatures, portalNotifications } from '@/content/portal'
import { PortalDashboard } from '@/components/portal/PortalDashboard'
import { PortalProjects } from '@/components/portal/PortalProjects'
import { PortalFiles } from '@/components/portal/PortalFiles'
import { PortalFeedback } from '@/components/portal/PortalFeedback'
import { PortalInvoices } from '@/components/portal/PortalInvoices'
import { PortalSupport } from '@/components/portal/PortalSupport'

const AUTH_KEY = 'kunal-portal-auth'

export type PortalSection =
  | 'dashboard'
  | 'projects'
  | 'files'
  | 'feedback'
  | 'invoices'
  | 'support'

const sectionMeta: Record<PortalSection, { label: string; icon: typeof LayoutDashboard }> = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard },
  projects: { label: 'Projects', icon: FolderKanban },
  files: { label: 'Files', icon: FileCheck2 },
  feedback: { label: 'Feedback', icon: MessageSquareText },
  invoices: { label: 'Invoices', icon: Receipt },
  support: { label: 'Support', icon: LifeBuoy },
}

/* ------------------------------- Landing view ------------------------------ */

function PortalLanding({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('client@acme.co')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('Enter any email and password to try the demo portal.')
      return
    }
    try {
      localStorage.setItem(AUTH_KEY, '1')
    } catch {
      /* storage unavailable — session-only login */
    }
    toast.success('Welcome back, Acme Co. — signed in to the demo portal.')
    onLogin()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr,0.85fr] lg:gap-14">
        {/* Hero + feature cards */}
        <div>
          <Reveal>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              Client Portal Suite
            </h1>
            <p className="mt-2 font-display-italic text-xl text-muted-foreground md:text-2xl">
              A Dedicated Space for My Clients
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Every project I run gets its own portal — timelines, files, approvals, invoices and
              direct support in one tidy place. No lost emails, no version chaos.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
            {portalFeatures.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="card-hover h-full rounded-xl border bg-card p-5">
                  <h3 className="font-display text-lg">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Login card */}
        <Reveal delay={0.15}>
          <div className="rounded-2xl border bg-card p-6 shadow-warm dark:shadow-dusk md:p-8">
            <h2 className="font-display text-2xl">Client Login</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to your project workspace.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="portal-email">Email</Label>
                <Input
                  id="portal-email"
                  type="email"
                  autoComplete="email"
                  placeholder="client@acme.co"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="portal-password">Password</Label>
                  <button
                    type="button"
                    className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                    onClick={() =>
                      toast.info('Password reset is simulated in this demo — any credentials work.')
                    }
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="portal-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter any password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="portal-remember"
                  checked={remember}
                  onCheckedChange={(v) => setRemember(v === true)}
                />
                <Label htmlFor="portal-remember" className="cursor-pointer text-sm font-normal">
                  Remember me
                </Label>
              </div>
              {error ? (
                <p role="alert" className="text-xs text-destructive">
                  {error}
                </p>
              ) : null}
              <Button type="submit" className="cta-glow h-11 w-full rounded-lg font-medium">
                Log In
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Demo: any credentials work.
              </p>
              <Separator />
              <p className="text-center text-sm text-muted-foreground">
                New clients?{' '}
                <a
                  href="#/contact"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Get in touch
                </a>
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

/* ------------------------------- Portal shell ------------------------------ */

interface PortalShellProps {
  section: PortalSection
  onSectionChange: (s: PortalSection) => void
  onLogout: () => void
}

function PortalShell({ section, onSectionChange, onLogout }: PortalShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const navList = (
    <nav aria-label="Portal sections" className="flex flex-col gap-1">
      {(Object.keys(sectionMeta) as PortalSection[]).map((key) => {
        const meta = sectionMeta[key]
        const Icon = meta.icon
        const active = section === key
        return (
          <button
            key={key}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onSectionChange(key)
              setMobileNavOpen(false)
            }}
            className={cn(
              'flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {meta.label}
          </button>
        )
      })}
      <Separator className="my-3" />
      <a
        href="#/home"
        className="flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        Back to Portfolio
      </a>
      <button
        type="button"
        onClick={() => {
          setMobileNavOpen(false)
          onLogout()
        }}
        className="flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
      >
        <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
        Log Out
      </button>
    </nav>
  )

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex min-h-[640px]">
          {/* Desktop sidebar */}
          <aside className="hidden w-60 shrink-0 flex-col border-r bg-muted/40 p-4 lg:flex">
            <div className="flex items-center gap-2 px-2 py-1">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground"
              >
                {'</>'}
              </span>
              <div>
                <p className="text-sm font-semibold">Client Portal</p>
                <p className="text-xs text-muted-foreground">kunalgupta25.me</p>
              </div>
            </div>
            <div className="mt-5 flex-1">{navList}</div>
          </aside>

          {/* Main column */}
          <div className="min-w-0 flex-1">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3 border-b px-4 py-3 md:px-6">
              <div className="flex min-w-0 items-center gap-2">
                <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="lg:hidden"
                      aria-label="Open portal navigation"
                    >
                      <Menu className="h-5 w-5" aria-hidden="true" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72">
                    <SheetHeader>
                      <SheetTitle>Client Portal</SheetTitle>
                    </SheetHeader>
                    <div className="px-4 pb-6">{navList}</div>
                  </SheetContent>
                </Sheet>
                <h2 className="truncate text-sm font-semibold md:text-base">
                  {sectionMeta[section].label}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative"
                      aria-label="Notifications"
                    >
                      <Bell className="h-5 w-5" aria-hidden="true" />
                      <span
                        aria-hidden="true"
                        className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {portalNotifications.map((n) => (
                      <DropdownMenuItem
                        key={n.id}
                        className="flex flex-col items-start gap-0.5 py-2.5"
                      >
                        <span className="text-sm">{n.title}</span>
                        <span className="text-xs text-muted-foreground">{n.time}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
                      aria-label="Account menu"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
                      >
                        AC
                      </span>
                      <span className="hidden text-sm font-medium sm:block">Acme Co.</span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      <span className="block text-sm">Acme Co.</span>
                      <span className="block text-xs font-normal text-muted-foreground">
                        client@acme.co
                      </span>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout}>
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Log Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Section content */}
            <div className="p-4 md:p-6">
              {section === 'dashboard' && (
                <PortalDashboard onOpenProjects={() => onSectionChange('projects')} />
              )}
              {section === 'projects' && <PortalProjects />}
              {section === 'files' && <PortalFiles />}
              {section === 'feedback' && <PortalFeedback />}
              {section === 'invoices' && <PortalInvoices />}
              {section === 'support' && <PortalSupport />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ Top-level view ----------------------------- */

export function PortalView() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [section, setSection] = useState<PortalSection>('dashboard')

  // Deferred read so SSR markup and client markup agree (avoids hydration mismatch).
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        setAuthed(localStorage.getItem(AUTH_KEY) === '1')
      } catch {
        setAuthed(false)
      }
    }, 0)
    return () => clearTimeout(t)
  }, [])

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_KEY)
    } catch {
      /* ignore */
    }
    setSection('dashboard')
    setAuthed(false)
    toast('Signed out of the Client Portal.')
  }

  if (authed === null) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6" aria-hidden="true">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-muted" />
        <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-muted" />
      </div>
    )
  }

  return authed ? (
    <PortalShell section={section} onSectionChange={setSection} onLogout={handleLogout} />
  ) : (
    <PortalLanding onLogin={() => setAuthed(true)} />
  )
}
