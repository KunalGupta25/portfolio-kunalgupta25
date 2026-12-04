'use client'

import { CalendarDays, Clock, Plus } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusChip } from '@/components/site/StatusChip'
import { adminBillingSummary, adminBookings, adminInvoices } from '@/content/admin'

export function AdminBilling() {
  return (
    <div className="space-y-6">
      {/* Summary tiles */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {adminBillingSummary.map((tile) => (
          <div key={tile.label} className="rounded-xl border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {tile.label}
            </p>
            <p className="mt-1.5 font-display text-2xl md:text-3xl">{tile.value}</p>
          </div>
        ))}
      </div>

      {/* Invoices */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-display text-xl">Invoices</h4>
          <Button
            size="sm"
            className="cta-glow h-9"
            onClick={() => toast.success('New invoice draft created — fill client and line items (demo).')}
          >
            <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
            New Invoice
          </Button>
        </div>

        {/* Desktop table */}
        <div className="mt-3 hidden rounded-xl border bg-card md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Issued</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.number}</TableCell>
                  <TableCell>{invoice.client}</TableCell>
                  <TableCell>{invoice.service}</TableCell>
                  <TableCell className="font-semibold">{invoice.amount}</TableCell>
                  <TableCell>
                    <StatusChip status={invoice.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{invoice.issued}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile stacked cards */}
        <div className="mt-3 space-y-3 md:hidden">
          {adminInvoices.map((invoice) => (
            <div key={invoice.id} className="rounded-xl border bg-card p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">{invoice.number}</p>
                  <p className="text-xs text-muted-foreground">{invoice.client}</p>
                </div>
                <StatusChip status={invoice.status} />
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{invoice.service}</span>
                <span className="font-semibold">{invoice.amount}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Issued {invoice.issued}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bookings */}
      <div>
        <h4 className="font-display text-xl">Bookings — Consultation Calls</h4>
        <ul className="mt-3 grid gap-3 lg:grid-cols-2">
          {adminBookings.map((booking) => (
            <li key={booking.id} className="rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-sm font-semibold">{booking.client}</p>
                <StatusChip status={booking.status} />
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {booking.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {booking.time}
                </span>
              </p>
              <div className="mt-2.5">
                <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                  {booking.type}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
