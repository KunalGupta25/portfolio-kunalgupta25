import { PrismaClient, type Prisma } from '@prisma/client'

import { blogPosts } from '../src/content/blog'
import { pageDefaults } from '../src/content/page-defaults'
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
  services,
  skills,
  values,
} from '../src/content/site'

const database = new PrismaClient()

/* Icon-name maps: content files hold Lucide components; DB stores names. */
const SERVICE_ICONS = ['Globe', 'Bot', 'Layers'] // order matches site.ts services
const VALUE_ICONS = ['Target', 'Feather', 'BookOpen'] // order matches site.ts values

async function seedProjects(prisma: Prisma.TransactionClient) {
  if (!(await prisma.project.count()))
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

async function seedServices(prisma: Prisma.TransactionClient) {
  if (!(await prisma.service.count()))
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

async function seedAutomations(prisma: Prisma.TransactionClient) {
  if (!(await prisma.automationCaseStudy.count()))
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
    update: {},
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

async function seedBlog(prisma: Prisma.TransactionClient) {
  if (!(await prisma.blogPost.count()))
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

async function seedRecruiter(prisma: Prisma.TransactionClient) {
  if (!(await prisma.skill.count()))
    for (const [i, name] of skills.entries()) {
      await prisma.skill.create({ data: { name, category: 'General', order: i } })
    }

  if (!(await prisma.educationItem.count()))
    for (const [i, e] of education.entries()) {
      await prisma.educationItem.create({
        data: {
          title: e.title,
          institution: e.institution,
          period: e.period,
          detail: e.detail,
          order: i,
        },
      })
    }

  if (!(await prisma.certificate.count()))
    for (const [i, name] of certifications.entries()) {
      await prisma.certificate.create({ data: { name, order: i } })
    }

  await prisma.contactInfo.upsert({
    where: { id: 'main' },
    update: {},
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

  console.log(
    `  skills: ${skills.length}, education: ${education.length}, certificates: ${certifications.length}, contact: 1`,
  )
}

async function seedSettings(prisma: Prisma.TransactionClient) {
  const settings: { key: string; value: unknown }[] = [
    ...Object.entries(pageDefaults).map(([key, value]) => ({ key, value })),
    { key: 'hero', value: heroCopy },
    { key: 'ideaBanner', value: ideaBannerCopy },
    {
      key: 'values',
      value: values.map((v, i) => ({
        title: v.title,
        description: v.description,
        iconName: VALUE_ICONS[i] ?? 'Target',
      })),
    },
  ]
  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: { key: s.key, value: JSON.stringify(s.value) },
    })
  }
  console.log(`  site settings: ${settings.length}`)
}

async function main() {
  await database.$transaction(
    async (tx) => {
      await seedSettings(tx)
      if (await tx.siteSetting.findUnique({ where: { key: 'cmsInitialized' } })) return
      await seedProjects(tx)
      await seedServices(tx)
      await seedAutomations(tx)
      await seedBlog(tx)
      await seedRecruiter(tx)
      await tx.siteSetting.create({ data: { key: 'cmsInitialized', value: '1' } })
    },
    { timeout: 60000 },
  )
}
main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => database.$disconnect())
