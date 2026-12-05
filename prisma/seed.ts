/**
 * Prisma seed — loads the current src/content/*.ts data as initial rows.
 *
 * The static content files remain the initial source of truth; after seeding,
 * admin-panel edits live in SQLite and diverge from the files.
 *
 * Run: bun prisma/seed.ts   (or: bunx prisma db seed)
 */
import { PrismaClient } from '@prisma/client'

import { blogPosts } from '../src/content/blog'
import {
  adminBookings,
  adminInvoices,
  adminLeads,
  adminSettingsDefaults,
} from '../src/content/admin'
import {
  automationCaseStudies,
  automationHowItWorks,
  automationStats,
  poweredByTools,
} from '../src/content/automations'
import { allProjects } from '../src/content/projects'
import { serviceDetails } from '../src/content/services-detail'
import {
  contact,
  education,
  certifications,
  heroCopy,
  ideaBannerCopy,
  footerQuickLinks,
  footerServiceLinks,
  navLinks,
  services,
  skills,
  values,
} from '../src/content/site'

const prisma = new PrismaClient()

/* Icon-name maps: content files hold Lucide components; DB stores names. */
const SERVICE_ICONS = ['Globe', 'Bot', 'Layers'] // order matches site.ts services
const VALUE_ICONS = ['Target', 'Feather', 'BookOpen'] // order matches site.ts values

async function seedProjects() {
  await prisma.project.deleteMany()
  for (const [i, p] of allProjects.entries()) {
    await prisma.project.create({
      data: {
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        description: p.description,
        tags: JSON.stringify(p.tags),
        coverGradient: p.coverGradient,
        glyph: p.glyph,
        featured: p.featured,
        category: p.category,
        timeline: p.timeline,
        role: p.role,
        stack: JSON.stringify(p.stack),
        overview: p.overview,
        challenge: p.challenge,
        challengePoints: JSON.stringify(p.challengePoints),
        solution: p.solution,
        solutionPoints: JSON.stringify(p.solutionPoints),
        screenshots: JSON.stringify(p.screenshots),
        flow: JSON.stringify(p.flow),
        metrics: JSON.stringify(p.metrics),
        liveUrl: p.liveUrl,
        codeUrl: p.codeUrl,
        order: i,
      },
    })
  }
  console.log(`  projects: ${allProjects.length}`)
}

async function seedServices() {
  await prisma.service.deleteMany()
  for (const [i, s] of services.entries()) {
    const detail = serviceDetails.find((d) => d.slug === s.slug)
    await prisma.service.create({
      data: {
        slug: s.slug,
        title: s.title,
        tagline: s.tagline,
        description: s.description,
        iconName: SERVICE_ICONS[i] ?? 'Globe',
        whatItIs: JSON.stringify(detail?.whatItIs ?? []),
        whoItsFor: JSON.stringify(detail?.whoItsFor ?? []),
        deliverables: JSON.stringify(detail?.deliverables ?? []),
        process: JSON.stringify(detail?.process ?? []),
        order: i,
      },
    })
  }
  console.log(`  services: ${services.length}`)
}

async function seedAutomations() {
  await prisma.automationCaseStudy.deleteMany()
  for (const [i, a] of automationCaseStudies.entries()) {
    await prisma.automationCaseStudy.create({
      data: {
        slug: a.slug,
        title: a.title,
        tagline: a.tagline,
        summary: a.summary,
        tools: JSON.stringify(a.tools),
        gradient: a.gradient,
        glyph: a.glyph,
        metrics: JSON.stringify(a.metrics),
        workflow: JSON.stringify(a.workflow),
        inputs: JSON.stringify(a.inputs),
        outputs: JSON.stringify(a.outputs),
        benefits: JSON.stringify(a.benefits),
        order: i,
      },
    })
  }
  await prisma.siteSetting.upsert({
    where: { key: 'automationMeta' },
    update: {
      value: JSON.stringify({
        stats: automationStats,
        howItWorks: automationHowItWorks,
        poweredBy: poweredByTools,
      }),
    },
    create: {
      key: 'automationMeta',
      value: JSON.stringify({
        stats: automationStats,
        howItWorks: automationHowItWorks,
        poweredBy: poweredByTools,
      }),
    },
  })
  console.log(`  automation case studies: ${automationCaseStudies.length} + meta setting`)
}

async function seedBlog() {
  await prisma.blogPost.deleteMany()
  for (const [i, p] of blogPosts.entries()) {
    await prisma.blogPost.create({
      data: {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        date: p.date,
        readTime: p.readTime,
        views: p.views,
        featured: p.featured ?? false,
        editorsPick: p.editorsPick ?? false,
        gradient: p.gradient,
        glyph: p.glyph,
        overview: p.overview,
        sections: JSON.stringify(p.body),
        whatYouLearn: JSON.stringify(p.whatYouLearn),
        flowTitle: p.flowTitle,
        flowSteps: JSON.stringify(p.flowSteps ?? []),
        lessons: JSON.stringify(p.lessons),
        published: true,
        order: i,
      },
    })
  }
  console.log(`  blog posts: ${blogPosts.length}`)
}

async function seedRecruiter() {
  await prisma.skill.deleteMany()
  for (const [i, name] of skills.entries()) {
    await prisma.skill.create({ data: { name, category: 'General', order: i } })
  }

  await prisma.educationItem.deleteMany()
  for (const [i, e] of education.entries()) {
    await prisma.educationItem.create({
      data: { title: e.title, institution: e.institution, period: e.period, detail: e.detail, order: i },
    })
  }

  await prisma.certificate.deleteMany()
  for (const [i, name] of certifications.entries()) {
    await prisma.certificate.create({ data: { name, order: i } })
  }

  await prisma.contactInfo.upsert({
    where: { id: 'main' },
    update: {
      email: contact.email,
      location: contact.location,
      availability: contact.availability,
      education: contact.education,
      role: contact.role,
    },
    create: {
      id: 'main',
      email: contact.email,
      location: contact.location,
      availability: contact.availability,
      education: contact.education,
      role: contact.role,
      showEmail: true,
      showPhone: false,
      showLocation: true,
      showCvPublic: true,
    },
  })

  console.log(`  skills: ${skills.length}, education: ${education.length}, certificates: ${certifications.length}, contact: 1`)
}

async function seedSettings() {
  const settings: { key: string; value: unknown }[] = [
    {
      key: 'site',
      value: {
        ...adminSettingsDefaults,
        name: 'Kunal Gupta',
        navLinks,
        footerServiceLinks,
        footerQuickLinks,
      },
    },
    { key: 'hero', value: heroCopy },
    { key: 'ideaBanner', value: ideaBannerCopy },
    {
      key: 'values',
      value: values.map((v, i) => ({ title: v.title, description: v.description, iconName: VALUE_ICONS[i] ?? 'Target' })),
    },
  ]
  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: JSON.stringify(s.value) },
      create: { key: s.key, value: JSON.stringify(s.value) },
    })
  }
  console.log(`  site settings: ${settings.length}`)
}

async function seedBusiness() {
  await prisma.lead.deleteMany()
  for (const l of adminLeads) {
    await prisma.lead.create({
      data: {
        id: l.id,
        name: l.name,
        company: l.company,
        service: l.service,
        value: l.value,
        status: l.status,
        lastActivity: l.lastActivity,
      },
    })
  }

  await prisma.invoice.deleteMany()
  for (const inv of adminInvoices) {
    await prisma.invoice.create({
      data: {
        id: inv.id,
        number: inv.number,
        client: inv.client,
        service: inv.service,
        amount: inv.amount,
        status: inv.status,
        issued: inv.issued,
      },
    })
  }

  await prisma.booking.deleteMany()
  for (const b of adminBookings) {
    await prisma.booking.create({
      data: { id: b.id, client: b.client, type: b.type, date: b.date, time: b.time, status: b.status },
    })
  }

  console.log(`  leads: ${adminLeads.length}, invoices: ${adminInvoices.length}, bookings: ${adminBookings.length}`)
}

async function main() {
  console.log('Seeding SQLite database…')
  await seedProjects()
  await seedServices()
  await seedAutomations()
  await seedBlog()
  await seedRecruiter()
  await seedSettings()
  await seedBusiness()
  console.log('Seed complete.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
