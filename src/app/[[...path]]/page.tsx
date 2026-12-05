import { cache } from 'react'
import { notFound } from 'next/navigation'
import { publicContent } from '@/lib/cms/public'
import { PublicSite } from '@/components/cms/PublicSite'

export const dynamic = 'force-dynamic'
const content = cache(publicContent)
type Props = { params: Promise<{ path?: string[] }> }
const pages = [
  'home',
  'projects',
  'services',
  'automation-lab',
  'ai-lab',
  'about',
  'recruiters',
  'blog',
  'contact',
  'start-project',
  'book-consultation',
  'privacy',
  'terms',
  'portal',
]
async function resolve(params: Props['params']) {
  const { path = [] } = await params
  const [page = 'home', slug] = path
  if (path.length > 2 || !pages.includes(page)) notFound()
  const data = await content()
  const collections = {
    projects: data.allProjects,
    services: data.services,
    blog: data.blogPosts,
    'automation-lab': data.automationCaseStudies,
  }
  const item = Object.hasOwn(collections, page)
    ? collections[page as keyof typeof collections].find((i) => i.slug === slug)
    : undefined
  if (slug && !item) notFound()
  return {
    path,
    data,
    title: item?.title ?? (page === 'home' ? data.contact.role : page.replaceAll('-', ' ')),
  }
}
export async function generateMetadata({ params }: Props) {
  const { title, data } = await resolve(params)
  return {
    title: title + ' | ' + data.heroCopy.name,
    description: data.heroCopy.positioning,
    openGraph: { title, description: data.heroCopy.positioning },
  }
}
export default async function Page({ params }: Props) {
  const { path, data } = await resolve(params)
  return <PublicSite data={data} segments={path} />
}
