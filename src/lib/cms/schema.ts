import { z } from 'zod'

const text = z.string().max(32000)
const title = text.trim().min(1)
const list = z.array(text).max(200)
const order = z.number().int().min(0).max(100000)
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(120)
const url = z
  .string()
  .max(2048)
  .regex(/^(?:https?:\/\/[^\s]+|#\/[\w/-]*|\/(?!\/)[\w./-]*)$/)
const optionalUrl = z.union([url, z.literal('')]).nullable()
const link = z.object({ label: title, href: url })
const metrics = z.array(z.object({ value: text, label: text }))
const flow = z.array(z.object({ label: text, detail: text }))
const parts = z.array(z.object({ title: text, description: text }))
const common = { slug, title, order }
export const records = {
  project: z.object({
    ...common,
    subtitle: text,
    description: text,
    tags: list,
    coverGradient: text,
    glyph: text,
    featured: z.boolean(),
    category: z.enum(['AI & Automation', 'Web Apps', 'Tools & Productivity']),
    timeline: text,
    role: text,
    stack: list,
    overview: text,
    challenge: text,
    challengePoints: list,
    solution: text,
    solutionPoints: list,
    screenshots: z.array(z.object({ title: text, caption: text })),
    flow,
    metrics,
    liveUrl: optionalUrl,
    codeUrl: optionalUrl,
  }),
  service: z.object({
    ...common,
    tagline: text,
    description: text,
    iconName: z.enum(['Globe', 'Bot', 'Layers']),
    whatItIs: list,
    whoItsFor: z.array(z.object({ audience: text, note: text })),
    deliverables: list,
    process: parts,
  }),
  automationCaseStudy: z.object({
    ...common,
    tagline: text,
    summary: text,
    tools: list,
    gradient: text,
    glyph: text,
    metrics,
    workflow: flow,
    inputs: list,
    outputs: list,
    benefits: list,
  }),
  blogPost: z.object({
    ...common,
    excerpt: text,
    category: title,
    date: title,
    readTime: text,
    views: text.nullable(),
    featured: z.boolean(),
    editorsPick: z.boolean(),
    gradient: text,
    glyph: text,
    overview: text,
    sections: z.array(z.object({ id: slug, heading: text, paragraphs: list, bullets: list.optional() })),
    whatYouLearn: list,
    flowTitle: text.nullable(),
    flowSteps: list,
    lessons: list,
    published: z.boolean(),
  }),
  skill: z.object({ name: title, category: text, order }),
  educationItem: z.object({ title, institution: title, period: text, detail: text.nullable(), order }),
  certificate: z.object({
    name: title,
    issuer: text.nullable(),
    issuedAt: text.nullable(),
    link: optionalUrl,
    order,
  }),
  contactInfo: z.object({
    email: z.email(),
    location: text,
    availability: text,
    education: text,
    role: text,
    phone: text.nullable(),
    showEmail: z.boolean(),
    showPhone: z.boolean(),
    showLocation: z.boolean(),
    showCvPublic: z.boolean(),
  }),
  lead: z.object({
    name: title,
    email: z.email().nullable(),
    company: text,
    service: text,
    value: text,
    status: title,
    lastActivity: text.nullable(),
    notes: text.nullable(),
  }),
  invoice: z.object({
    number: title,
    client: title,
    service: text,
    project: text.nullable(),
    amount: title,
    status: title,
    issued: text.nullable(),
    due: text.nullable(),
  }),
  booking: z.object({
    client: title,
    email: z.email().nullable(),
    type: title,
    date: title,
    time: title,
    notes: text.nullable(),
    status: title,
  }),
}
const heading = z.object({ heading: title, intro: text })
export const settings = {
  headings: z.object({
    projects: heading,
    services: heading,
    blog: heading,
    contact: heading,
    automations: heading,
  }),
  hero: z.object({ name: title, subtitle: text, positioning: text }),
  ideaBanner: z.object({ title, copy: text, cta: title }),
  about: z.object({ heading: title, subtitle: text, story: text, closing: text }),
  recruiter: z.object({ intro: text, cvUrl: optionalUrl }),
  aiLab: z.object({
    heading: title,
    intro: text,
    experiments: z.array(
      z.object({ title, tags: list, description: text, href: url, gradient: text, glyph: text }),
    ),
  }),
  navigation: z.object({ navLinks: z.array(link), footerQuickLinks: z.array(link) }),
  socials: z.object({ links: z.array(link) }),
  values: z.array(
    z.object({ title, description: text, iconName: z.enum(['Target', 'Feather', 'BookOpen']) }),
  ),
  automationMeta: z.object({
    stats: metrics,
    howItWorks: z.array(z.object({ step: text, description: text })),
    poweredBy: list,
  }),
}
export const labels = {
  headings: 'Page headings',
  hero: 'Home',
  project: 'Projects',
  service: 'Services',
  aiLab: 'AI Lab',
  blogPost: 'Blog posts',
  about: 'About',
  recruiter: 'For recruiters',
  contactInfo: 'Contact',
  socials: 'Social links',
  automationCaseStudy: 'Automation case studies',
  automationMeta: 'Automation lab',
  educationItem: 'Education',
  skill: 'Skills',
  certificate: 'Certificates',
  values: 'Values',
  ideaBanner: 'Project invitation',
  navigation: 'Navigation',
  lead: 'Leads',
  booking: 'Bookings',
  invoice: 'Invoices',
}
export type Collection = keyof typeof labels
export const schemas = { ...records, ...settings }
export function isCollection(name: unknown): name is Collection {
  return typeof name === 'string' && Object.hasOwn(labels, name)
}
