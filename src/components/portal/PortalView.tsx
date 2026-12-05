'use client'

import { useState } from 'react'
import {useRouter} from 'next/navigation'
import {
  ArrowLeft,
  Bell,
  FileCheck2,
  FolderKanban,
  LifeBuoy,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Receipt,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { portalNotifications } from '@/content/portal'
import { PortalDashboard } from '@/components/portal/PortalDashboard'
import { PortalProjects } from '@/components/portal/PortalProjects'
import { PortalFiles } from '@/components/portal/PortalFiles'
import { PortalFeedback } from '@/components/portal/PortalFeedback'
import { PortalInvoices } from '@/components/portal/PortalInvoices'
import { PortalSupport } from '@/components/portal/PortalSupport'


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

interface PortalShellProps {
  section: PortalSection
  onSectionChange: (section: PortalSection) => void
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
        href="/"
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
  const router=useRouter()
  const [section,setSection] = useState<PortalSection>('dashboard')
  return <><aside className="bg-muted px-6 py-3 text-center">Client portal demo · sample data only</aside>
    <PortalShell section={section} onSectionChange={setSection} onLogout={()=>router.push('/')}/></>
}
