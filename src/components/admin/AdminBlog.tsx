'use client'

import { useState } from 'react'
import { Eye, X } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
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
import { Textarea } from '@/components/ui/textarea'
import { StatusChip } from '@/components/site/StatusChip'
import { adminPosts, blogEditorBody } from '@/content/admin'
import { cn } from '@/lib/utils'

const CATEGORIES = ['AI & ML', 'Development', 'Product', 'Experiments', 'Career']
const TAGS = ['Next.js', 'MCP', 'RAG', 'Automation', 'Career', 'AI Agents']

interface PostStatus {
  status: 'Published' | 'Draft' | 'Scheduled'
}

export function AdminBlog() {
  const [title, setTitle] = useState('Building an AI Automation Workflow for My Freelance Business')
  const [slug, setSlug] = useState('ai-automation-workflow-freelance-business')
  const [status, setStatus] = useState<PostStatus['status']>('Published')
  const [schedule, setSchedule] = useState('')
  const [excerpt, setExcerpt] = useState(
    'The exact workflow I use to capture leads, parse them with AI, and follow up — without touching a spreadsheet.',
  )
  const [categories, setCategories] = useState<string[]>(['AI & ML'])
  const [tags, setTags] = useState<string[]>(['Automation', 'AI Agents'])

  const toggleChip = (
    list: string[],
    setList: (v: string[]) => void,
    value: string,
    label: string,
  ) => {
    if (list.includes(value)) {
      setList(list.filter((v) => v !== value))
    } else {
      setList([...list, value])
      toast(`Added ${label}: ${value}`)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1fr,380px]">
        {/* Editor panel */}
        <div className="space-y-4 rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-xl">Edit Blog Post</h4>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="h-9"
                onClick={() => toast('Preview opened — rendering the post as readers will see it (demo).')}
              >
                <Eye className="mr-2 h-4 w-4" aria-hidden="true" />
                Preview
              </Button>
              <Button
                size="sm"
                className="cta-glow h-9"
                onClick={() => toast.success(`Post published: ${title}`)}
              >
                Publish
              </Button>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="post-title">Title</Label>
                <Input id="post-title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-slug">Slug</Label>
                <Input id="post-slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-status">Status</Label>
                <Select
                  value={status}
                  onValueChange={(v) => setStatus(v as PostStatus['status'])}
                >
                  <SelectTrigger id="post-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="post-schedule">Schedule date</Label>
                <Input
                  id="post-schedule"
                  type="date"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Used when status is Scheduled. Leave empty to publish immediately.
                </p>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="post-excerpt">Excerpt</Label>
                <Textarea
                  id="post-excerpt"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows={2}
                />
              </div>

              {/* Categories chips */}
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Categories</Label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => {
                    const active = categories.includes(c)
                    return (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChip(categories, setCategories, c, 'category')}
                        className={cn(
                          'inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                          active
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        {c}
                        {active ? <X className="h-3 w-3" aria-hidden="true" /> : null}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tags chips */}
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Tags</Label>
                <div className="flex flex-wrap gap-2">
                  {TAGS.map((t) => {
                    const active = tags.includes(t)
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChip(tags, setTags, t, 'tag')}
                        className={cn(
                          'inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                          active
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        {t}
                        {active ? <X className="h-3 w-3" aria-hidden="true" /> : null}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Body */}
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="post-body">Body</Label>
                <Textarea
                  id="post-body"
                  readOnly
                  value={blogEditorBody}
                  rows={10}
                  className="nice-scrollbar resize-none font-mono text-xs"
                  aria-label="Post body (read-only demo)"
                />
                <p className="text-xs text-muted-foreground">
                  Body editing is read-only in this demo — the live CMS ships a full editor.
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Post list */}
        <div className="rounded-xl border bg-card p-5">
          <h4 className="font-display text-xl">Posts</h4>
          <p className="mt-1 text-xs text-muted-foreground">{adminPosts.length} posts total</p>
          <ul className="mt-3 max-h-[560px] space-y-3 overflow-y-auto nice-scrollbar pr-1">
            {adminPosts.map((post) => (
              <li key={post.id}>
                <button
                  type="button"
                  onClick={() => toast(`Opened post (demo): ${post.title}`)}
                  className="w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted"
                >
                  <p className="text-sm font-medium leading-snug">{post.title}</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.views} views</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                  </p>
                  <div className="mt-2">
                    <StatusChip status={post.status} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Post list table (desktop) */}
      <div className="hidden rounded-xl border bg-card xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Views</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adminPosts.map((post) => (
              <TableRow key={post.id}>
                <TableCell className="max-w-md truncate font-medium">{post.title}</TableCell>
                <TableCell>{post.category}</TableCell>
                <TableCell>
                  <StatusChip status={post.status} />
                </TableCell>
                <TableCell>{post.views}</TableCell>
                <TableCell className="text-muted-foreground">{post.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
