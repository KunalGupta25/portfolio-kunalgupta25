import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { isCollection, labels, schemas } from '@/lib/cms/schema'
import { isSetting, rows, setting } from '@/lib/cms/store'
import { Editor, type Entry, type Field } from '@/components/cms/Editor'
import { AdminView } from '@/components/admin/AdminView'
import { Deliveries } from './deliveries'

const sections = { overview: 'Overview', project: 'Projects/Content', ...Object.fromEntries(Object.entries(labels).filter(([key]) => key !== 'project')), deliveries: 'Enquiry deliveries' }

async function Overview() {
  const totals = await Promise.all([
    db.lead.count(), db.booking.count(), db.invoice.count(), db.project.count(),
    db.blogPost.count({ where: { published: true } }),
  ])
  const cards = [
    ['lead', 'Leads'], ['booking', 'Bookings'], ['invoice', 'Invoices'],
    ['projects', 'Projects'], ['blogPost', 'Published posts'],
  ]
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
      {cards.map(([id, label], index) => (
        <Link key={id} href={'/admin?section=' + id} className="rounded-xl border bg-card p-4 hover:border-primary">
          <span className="block text-sm text-muted-foreground">{label}</span>
          <strong className="font-display text-3xl">{totals[index]}</strong>
        </Link>
      ))}
    </div>
  )
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ section?: string }> }) {
  if (!(await getAdminSession())) redirect('/admin/login')
  const { section } = await searchParams
  const key = section === 'projects' ? 'project' : isCollection(section) ? section : section === 'deliveries' ? 'deliveries' : 'overview'
  let panel
  if (key === 'overview') panel = <Overview />
  else if (key === 'deliveries') panel = <Deliveries />
  else {
    const entries = isSetting(key) ? [await setting(key)] : await rows(key)
    panel = <Editor key={key} collection={key} entries={entries as Entry[]}
      field={schemas[key].toJSONSchema() as Field} single={isSetting(key) || key === 'contactInfo'} />
  }
  return <AdminView section={key} sections={sections}>{panel}</AdminView>
}
