'use client'

import { useMemo, useState } from 'react'
import { UserPlus } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusChip } from '@/components/site/StatusChip'
import { adminLeads, type AdminLead } from '@/content/admin'
import { cn } from '@/lib/utils'

const LEAD_STATUSES: AdminLead['status'][] = ['New', 'In Progress', 'Qualified', 'Won', 'Lost']
const SERVICES = ['Business Website', 'Web App', 'AI Automation', 'White-Label Development']

export function AdminLeads() {
  const [leads, setLeads] = useState(adminLeads)
  const [filter, setFilter] = useState<'All' | AdminLead['status']>('All')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    service: SERVICES[0],
    value: '',
    status: 'New' as AdminLead['status'],
  })
  const [formError, setFormError] = useState('')

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    map.set('All', leads.length)
    for (const s of LEAD_STATUSES) map.set(s, leads.filter((l) => l.status === s).length)
    return map
  }, [leads])

  const visible = filter === 'All' ? leads : leads.filter((l) => l.status === filter)

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.company.trim()) {
      setFormError('Name and company are required.')
      return
    }
    const value = form.value.trim()
    const lead: AdminLead = {
      id: `local-${Date.now()}`,
      name: form.name.trim(),
      company: form.company.trim(),
      service: form.service,
      value: value ? `\u20b9${value}` : '\u20b9\u2014',
      status: form.status,
      lastActivity: 'Just now',
    }
    setLeads((prev) => [lead, ...prev])
    setOpen(false)
    setForm({ name: '', company: '', service: SERVICES[0], value: '', status: 'New' })
    setFormError('')
    toast.success(`Lead added: ${lead.name} — ${lead.company}`)
  }

  return (
    <div className="space-y-4">
      {/* Filter chips + Add Lead */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter leads by status">
          {(['All', ...LEAD_STATUSES] as const).map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className={cn(
                'min-h-[36px] rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                filter === status
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {status} ({counts.get(status) ?? 0})
            </button>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="cta-glow h-9">
              <UserPlus className="mr-2 h-4 w-4" aria-hidden="true" />
              Add Lead
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Lead</DialogTitle>
              <DialogDescription>
                Create a CRM entry. It is stored locally for this demo.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="lead-name">Name</Label>
                <Input
                  id="lead-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rahul Verma"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lead-company">Company</Label>
                <Input
                  id="lead-company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="e.g. Northstar Media"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="lead-service">Service</Label>
                  <Select
                    value={form.service}
                    onValueChange={(v) => setForm({ ...form, service: v })}
                  >
                    <SelectTrigger id="lead-service">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lead-value">Value (\u20b9)</Label>
                  <Input
                    id="lead-value"
                    inputMode="numeric"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    placeholder="e.g. 1,20,000"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lead-status">Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm({ ...form, status: v as AdminLead['status'] })}
                >
                  <SelectTrigger id="lead-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LEAD_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {formError ? (
                <p role="alert" className="text-xs text-destructive">
                  {formError}
                </p>
              ) : null}
              <DialogFooter>
                <Button type="submit">Add Lead</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Desktop table */}
      <div className="hidden rounded-xl border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Activity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell>{lead.service}</TableCell>
                <TableCell className="font-semibold">{lead.value}</TableCell>
                <TableCell>
                  <StatusChip status={lead.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">{lead.lastActivity}</TableCell>
              </TableRow>
            ))}
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  No leads with this status yet.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>

      {/* Mobile stacked cards */}
      <div className="space-y-3 md:hidden">
        {visible.map((lead) => (
          <div key={lead.id} className="rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{lead.name}</p>
                <p className="text-xs text-muted-foreground">
                  {lead.company} · {lead.service}
                </p>
              </div>
              <StatusChip status={lead.status} />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-sm">
              <span className="font-semibold">{lead.value}</span>
              <span className="text-xs text-muted-foreground">{lead.lastActivity}</span>
            </div>
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
            No leads with this status yet.
          </p>
        ) : null}
      </div>
    </div>
  )
}
