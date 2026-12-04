'use client'

import { Download } from 'lucide-react'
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
import { portalInvoices } from '@/content/portal'

export function PortalInvoices() {
  const handleDownload = (number: string) => toast(`Invoice PDF download started (demo): ${number}`)
  const handleDownloadAll = () =>
    toast.success('Preparing invoice bundle — download will begin shortly (demo).')

  return (
    <div className="space-y-4">
      {/* Summary strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <span className="text-muted-foreground">
            <span className="font-semibold text-foreground">{portalInvoices.length} invoices</span>
          </span>
          <span className="text-muted-foreground">
            Total billed:{' '}
            <span className="font-semibold text-foreground">\u20b92,90,000</span>
          </span>
          <span className="text-muted-foreground">
            Outstanding:{' '}
            <span className="font-semibold text-foreground">\u20b90 — all paid</span>
          </span>
        </div>
        <Button size="sm" variant="secondary" className="h-9" onClick={handleDownloadAll}>
          <Download className="mr-2 h-4 w-4" aria-hidden="true" />
          Download All
        </Button>
      </div>

      {/* Desktop table */}
      <div className="hidden rounded-xl border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portalInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.number}</TableCell>
                <TableCell>{invoice.project}</TableCell>
                <TableCell>{invoice.issued}</TableCell>
                <TableCell>{invoice.due}</TableCell>
                <TableCell className="font-semibold">{invoice.amount}</TableCell>
                <TableCell>
                  <StatusChip status={invoice.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    aria-label={`Download invoice ${invoice.number}`}
                    onClick={() => handleDownload(invoice.number)}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile stacked cards */}
      <div className="space-y-3 md:hidden">
        {portalInvoices.map((invoice) => (
          <div key={invoice.id} className="rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold">{invoice.number}</p>
              <StatusChip status={invoice.status} />
            </div>
            <p className="mt-1 text-sm">{invoice.project}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Issued {invoice.issued} · Due {invoice.due}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <p className="font-display text-xl">{invoice.amount}</p>
              <Button
                variant="secondary"
                size="sm"
                className="h-9"
                onClick={() => handleDownload(invoice.number)}
              >
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
