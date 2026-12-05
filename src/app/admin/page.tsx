import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import { isCollection, labels, schemas } from '@/lib/cms/schema'
import { isSetting, rows, setting } from '@/lib/cms/store'
import { Editor, type Entry, type Field } from '@/components/cms/Editor'
import { Deliveries } from './deliveries'

export const dynamic = 'force-dynamic'
export default async function Admin({ searchParams }: { searchParams: Promise<{ section?: string }> }) {
  if (!(await getAdminSession())) redirect('/admin/login')
  const section = (await searchParams).section ?? 'hero'
  const key = isCollection(section) ? section : 'hero'
  const deliveries = section === 'deliveries'
  const entries = deliveries ? [] : isSetting(key) ? [await setting(key)] : await rows(key)
  return (
    <main className="mx-auto max-w-6xl p-6">
      <header className="mb-8 flex flex-wrap items-center gap-6">
        <h1 className="mr-auto text-3xl font-bold">Portfolio admin</h1>
        <a href="/">View website</a>
        <a href="/api/auth/signout">Sign out</a>
      </header>
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <nav aria-label="CMS sections" className="flex flex-wrap gap-1 self-start md:flex-col">
          {Object.entries({ ...labels, deliveries: 'n8n deliveries' }).map(([id, label]) => (
            <a
              className={'rounded px-3 py-2 ' + (section === id ? 'bg-muted font-bold' : '')}
              key={id}
              href={'/admin?section=' + id}
            >
              {label}
            </a>
          ))}
        </nav>
        <section>
          <h2 className="mb-4 text-2xl font-semibold">{deliveries ? 'n8n deliveries' : labels[key]}</h2>
          {deliveries ? (
            <Deliveries />
          ) : (
            <Editor
              key={key}
              collection={key}
              field={schemas[key].toJSONSchema() as Field}
              entries={entries as Entry[]}
              single={isSetting(key) || key === 'contactInfo'}
            />
          )}
        </section>
      </div>
    </main>
  )
}
