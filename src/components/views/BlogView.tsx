'use client'

import type { BlogPost } from '@/content/blog'
import { useContent } from '@/components/cms/Content'

import { useMemo, useState } from 'react'
import { ArrowUpRight, CalendarDays, Clock3, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { cn } from '@/lib/utils'

/* --------------------------------- Cards ----------------------------------- */

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        {post.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
        {post.readTime}
      </span>
      {post.views && (
        <span className="inline-flex items-center gap-1.5">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          {post.views} views
        </span>
      )}
    </div>
  )
}

function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`${post.title} — read article`}
    >
      <Card className="card-hover h-full overflow-hidden rounded-xl border-border py-0">
        <div
          className={cn(
            'relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br',
            post.gradient,
          )}
        >
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
          <span className="relative font-mono text-xl font-bold text-white/90 transition-transform duration-500 group-hover:scale-110">
            {post.glyph}
          </span>
          <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            Editor&apos;s Pick
          </span>
        </div>
        <CardContent className="flex flex-col gap-3 p-6">
          <Badge
            variant="outline"
            className="w-fit rounded-full border-primary/30 px-3 py-0.5 text-xs font-semibold text-primary"
          >
            {post.category}
          </Badge>
          <h3 className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {post.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-auto flex items-center justify-between pt-2">
            <PostMeta post={post} />
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </CardContent>
      </Card>
    </a>
  )
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`${post.title} — read article`}
    >
      <Card className="card-hover h-full rounded-xl border-border">
        <CardContent className="flex h-full flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <Badge
              variant="outline"
              className="rounded-full border-primary/30 px-2.5 text-xs font-semibold text-primary"
            >
              {post.category}
            </Badge>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">{post.title}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-auto pt-2">
            <PostMeta post={post} />
          </div>
        </CardContent>
      </Card>
    </a>
  )
}

/* -------------------------------- Blog view -------------------------------- */

export function BlogView() {
  const { headings, blogPosts } = useContent()
  const [category, setCategory] = useState<string>('All Posts')

  const blogCategories = Array.from(new Set(blogPosts.map(p => p.category)), name => ({name, count: blogPosts.filter(p => p.category === name).length}))
  const editorsPicks = useMemo(() => blogPosts.filter((p) => p.editorsPick).slice(0, 2), [blogPosts])

  const visible = useMemo(() => {
    const posts = blogPosts.filter((p) => !editorsPicks.includes(p))
    if (category === 'All Posts') return posts
    return posts.filter((p) => p.category === category)
  }, [blogPosts, category, editorsPicks])

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob -top-20 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-14 sm:px-6 md:pb-12 md:pt-20">
          <Reveal>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{headings.blog.heading}</h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">{headings.blog.intro}</p>
          </Reveal>
        </div>
      </section>

      {/* Editor's Picks */}
      <section aria-label="Editor's picks">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          <Reveal>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Editor&apos;s Picks
            </h2>
          </Reveal>
          <Stagger className="mt-6 grid gap-6 md:grid-cols-2">
            {editorsPicks.map((post) => (
              <StaggerItem key={post.slug}>
                <FeaturedPostCard post={post} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Category filters */}
      <section aria-label="Category filters" className="border-y border-border/60 bg-card/40 mt-8">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <Button
              variant={category === 'All Posts' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategory('All Posts')}
              aria-pressed={category === 'All Posts'}
              className={cn(
                'h-11 rounded-full px-4 text-sm font-medium',
                category !== 'All Posts' && 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              All Posts
            </Button>
            {blogCategories.map((cat) => (
              <Button
                key={cat.name}
                variant={category === cat.name ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategory(cat.name)}
                aria-pressed={category === cat.name}
                className={cn(
                  'h-11 rounded-full px-4 text-sm font-medium',
                  category !== cat.name && 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {cat.name}
                <span
                  className={cn(
                    'ml-1.5 rounded-full px-1.5 text-xs font-semibold',
                    category === cat.name ? 'bg-white/20 dark:bg-white/15' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {cat.count}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Post grid */}
      <section aria-label="Article list">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          {visible.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">
              No posts in this category yet — new writing is on the way.
            </p>
          ) : (
            <Stagger key={category} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((post) => (
                <StaggerItem key={post.slug}>
                  <PostCard post={post} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
