'use client'

import { Download, FileText, Folder, Upload } from 'lucide-react'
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
import { portalFiles } from '@/content/portal'

export function PortalFiles() {
  const totalSizeMb = portalFiles.reduce((acc, f) => {
    const n = Number.parseFloat(f.size ?? '0')
    return Number.isNaN(n) ? acc : acc + n
  }, 0)
  const awaiting = portalFiles.filter((f) => f.status === 'For Review' || f.status === 'In Review')

  const handleDownload = (name: string) => toast(`Download started (demo): ${name}`)
  const handleUpload = () =>
    toast('Upload dialog opened — file uploads are simulated in this demo.')

  return (
    <div className="space-y-4">
      {/* Summary strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{portalFiles.length} items</span> ·{' '}
          {totalSizeMb.toFixed(1)} MB ·{' '}
          <span className="font-medium text-foreground">{awaiting.length} awaiting review</span>
        </p>
        <Button size="sm" className="cta-glow h-9" onClick={handleUpload}>
          <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
          Upload Files
        </Button>
      </div>

      {/* Desktop table */}
      <div className="hidden rounded-xl border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portalFiles.map((file) => (
              <TableRow key={file.id}>
                <TableCell className="font-medium">
                  <span className="flex items-center gap-2">
                    {file.type === 'Folder' ? (
                      <Folder className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    )}
                    {file.name}
                  </span>
                </TableCell>
                <TableCell>{file.type}</TableCell>
                <TableCell>{file.updated}</TableCell>
                <TableCell>{file.size ?? '—'}</TableCell>
                <TableCell>
                  <StatusChip status={file.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9"
                    aria-label={`Download ${file.name}`}
                    onClick={() => handleDownload(file.name)}
                    disabled={file.type === 'Folder'}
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
        {portalFiles.map((file) => (
          <div key={file.id} className="rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="flex items-center gap-2 text-sm font-semibold">
                {file.type === 'Folder' ? (
                  <Folder className="h-4 w-4 text-primary" aria-hidden="true" />
                ) : (
                  <FileText className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                )}
                {file.name}
              </p>
              <StatusChip status={file.status} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {file.type}
              {file.size ? ` · ${file.size}` : ''} · Updated {file.updated}
            </p>
            {file.type !== 'Folder' ? (
              <Button
                variant="secondary"
                size="sm"
                className="mt-3 h-9"
                onClick={() => handleDownload(file.name)}
              >
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                Download
              </Button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
