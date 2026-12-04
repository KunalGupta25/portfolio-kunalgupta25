import type { LucideIcon } from 'lucide-react'
import { services } from '@/content/site'

/* ---------------------------------- Types --------------------------------- */

export interface ProcessStep {
  title: string
  description: string
}

export interface ServiceDetail {
  slug: string
  title: string
  tagline: string
  icon: LucideIcon
  whatItIs: string[]
  whoItsFor: { audience: string; note: string }[]
  deliverables: string[]
  process: ProcessStep[]
}

/* --------------------------------- Content -------------------------------- */

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'business-website-development',
    title: services[0].title,
    tagline: services[0].tagline,
    icon: services[0].icon,
    whatItIs: [
      'A complete business website service: strategy, design, build and launch. I create modern, fast and reliable websites for businesses and personal brands — marketing sites, landing pages and full company catalogues.',
      'Every site is built to convert: clear messaging, structured pages, fast load times and SEO foundations baked in from the first commit, not bolted on at the end.',
    ],
    whoItsFor: [
      { audience: 'Individuals', note: 'Personal brands, portfolios and professional profiles' },
      { audience: 'Business Owners', note: 'Local businesses and exporters who need credibility online' },
      { audience: 'Teams', note: 'Product teams needing a fast marketing site or landing pages' },
      { audience: 'Professionals', note: 'Consultants and freelancers who sell through their website' },
      { audience: 'Agencies', note: 'Agencies needing overflow build capacity under their brand' },
    ],
    deliverables: [
      'Discovery call and page-by-page content structure',
      'Responsive, on-brand design for mobile and desktop',
      'Production build with performance optimization',
      'SEO foundation: metadata, schema markup, sitemap',
      'Lead capture forms routed to email and WhatsApp',
      'Launch, hosting setup and post-launch support window',
    ],
    process: [
      { title: 'Discovery & Structure', description: 'We map your goals, audience and the exact pages needed to convert visitors into enquiries.' },
      { title: 'Design & Build', description: 'I design and build the site with regular previews — you see real progress every few days.' },
      { title: 'SEO & Polish', description: 'Metadata, performance tuning and cross-device polish before anything goes public.' },
      { title: 'Launch & Support', description: 'We ship, wire up your domains and forms, and I stay available for post-launch fixes.' },
    ],
  },
  {
    slug: 'ai-automation',
    title: services[1].title,
    tagline: services[1].tagline,
    icon: services[1].icon,
    whatItIs: [
      'Custom AI solutions that automate repetitive work, organize knowledge and improve productivity — workflow automations, AI agents, document intelligence and internal tools.',
      'I start from your actual process, not the technology. We find the hours leaking out of your week, then design an automation that saves them reliably — with humans in the loop where it matters.',
    ],
    whoItsFor: [
      { audience: 'Individuals', note: 'Professionals drowning in manual, repetitive computer work' },
      { audience: 'Business Owners', note: 'Owner-operators who want hours back without hiring' },
      { audience: 'Teams', note: 'Teams with manual handoffs between tools and people' },
      { audience: 'Professionals', note: 'Sales, ops and finance roles with high-volume workflows' },
      { audience: 'Agencies', note: 'Agencies productizing internal processes for their clients' },
    ],
    deliverables: [
      'Process audit identifying automation-ready workflows',
      'Workflow design with clear inputs, outputs and failure handling',
      'Working automation on n8n, Zapier or custom code',
      'AI steps with guardrails: validation and exception queues',
      'Documentation and a handover walkthrough',
      'Monitoring and an iteration window after deployment',
    ],
    process: [
      { title: 'Understand Your Process', description: 'We walk through the workflow step by step and find where the real hours go.' },
      { title: 'Design the Automation', description: 'I design the workflow with inputs, outputs, AI steps and failure paths on paper first.' },
      { title: 'Test & Refine', description: 'We run the automation on real cases, tune the AI steps and handle the edge cases.' },
      { title: 'Deploy & Scale', description: 'It goes live with monitoring, docs, and a handover so your team owns it.' },
    ],
  },
  {
    slug: 'white-label-development',
    title: services[2].title,
    tagline: services[2].tagline,
    icon: services[2].icon,
    whatItIs: [
      'Reliable, production-ready web apps and AI solutions delivered under your own brand. I work in the background while your clients see your name on everything — code, communication and delivery.',
      'You get an engineering partner without the overhead of hiring: scoped projects, predictable quality, and work your agency can put its name on with confidence.',
    ],
    whoItsFor: [
      { audience: 'Individuals', note: 'Founders building a product idea under their own brand' },
      { audience: 'Business Owners', note: 'Businesses reselling software capabilities to their clients' },
      { audience: 'Teams', note: 'Product teams needing senior execution on a scoped module' },
      { audience: 'Professionals', note: 'Consultants packaging a technical deliverable for a client' },
      { audience: 'Agencies', note: 'Design and marketing agencies needing a build partner' },
    ],
    deliverables: [
      'Scoped technical proposal with milestones and estimates',
      'Production-ready code under your brand and ownership',
      'Clean documentation for future maintenance',
      'Deployment and environment setup',
      'Optional white-label client communication on your behalf',
      'Post-delivery support and iteration window',
    ],
    process: [
      { title: 'Scope & Proposal', description: 'We define the deliverable, milestones and terms — clear before any code is written.' },
      { title: 'Build in the Background', description: 'I execute under your brand, with milestone previews on your schedule.' },
      { title: 'Quality Pass', description: 'Testing, documentation and polish so the work is maintainable long after handover.' },
      { title: 'White-Label Handover', description: 'Code, docs and deployment transfer to you — or I stay invisible behind your client communication.' },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((s) => s.slug === slug)
}
