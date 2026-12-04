'use client'

import { Check, MessageSquare, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StatusChip } from '@/components/site/StatusChip'
import {
  portalApprovals,
  portalApprovalsCount,
  portalFeedback,
  portalFeedbackCount,
} from '@/content/portal'

export function PortalFeedback() {
  return (
    <div className="space-y-4">
      <Tabs defaultValue="feedback">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="feedback">Feedback ({portalFeedbackCount})</TabsTrigger>
            <TabsTrigger value="approvals">Approvals ({portalApprovalsCount})</TabsTrigger>
          </TabsList>
          <Button
            size="sm"
            className="cta-glow h-9"
            onClick={() => toast.success('Review requested — Kunal has been notified.')}
          >
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
            Request Review
          </Button>
        </div>

        {/* Feedback list */}
        <TabsContent value="feedback" className="mt-4">
          <div className="rounded-xl border bg-card">
            <ul className="divide-y">
              {portalFeedback.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold">
                      {item.item}
                      {item.version ? (
                        <span className="ml-2 rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
                          {item.version}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Updated {item.date} ·{' '}
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" aria-hidden="true" />
                        {item.comments} comments
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusChip status={item.status} />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-9 text-primary"
                      onClick={() =>
                        toast(`Thread opened (demo): ${item.item} — ${item.comments} comments`)
                      }
                    >
                      Open thread
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        {/* Approvals list */}
        <TabsContent value="approvals" className="mt-4">
          <div className="rounded-xl border bg-card">
            <ul className="divide-y">
              {portalApprovals.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{item.item}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Requested {item.requested}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusChip status={item.status} />
                    {item.status === 'Pending' ? (
                      <>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-9"
                          onClick={() => toast.success(`Approved: ${item.item}`)}
                        >
                          <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-9"
                          onClick={() => toast(`Change requested: ${item.item}`)}
                        >
                          Request changes
                        </Button>
                      </>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Showing 4 of {portalApprovalsCount} approvals — older items are archived in the demo.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
