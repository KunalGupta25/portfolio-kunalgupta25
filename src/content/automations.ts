/* ---------------------------------- Types --------------------------------- */

export interface AutomationMetric {
  value: string
  label: string
}

export interface WorkflowStep {
  label: string
  detail: string
}

export interface AutomationCaseStudy {
  slug: string
  title: string
  tagline: string
  summary: string
  tools: string[]
  gradient: string
  glyph: string
  metrics: AutomationMetric[]
  workflow: WorkflowStep[]
  inputs: string[]
  outputs: string[]
  benefits: string[]
}

/* --------------------------------- Content -------------------------------- */

export const automationCaseStudies: AutomationCaseStudy[] = [
  {
    slug: 'ai-lead-qualification',
    title: 'AI Lead Qualification',
    tagline: 'Turn new leads into sales-ready opportunities — automatically.',
    summary:
      'Every new lead is enriched with company and role data, scored by AI against explicit qualification criteria, and routed: qualified leads reach sales with a context brief in under five minutes, the rest enter a structured nurture sequence. Manual triage disappears.',
    tools: ['n8n', 'Zapier', 'LLM APIs', 'HubSpot CRM'],
    gradient: 'from-bronze via-brass to-night',
    glyph: '<leads/>',
    metrics: [
      { value: '1 wk', label: 'Build time' },
      { value: 'Explicit criteria', label: 'Scoring is transparent, not a black box' },
      { value: 'Every lead', label: 'Enriched and scored on arrival' },
      { value: 'Audit log', label: 'Every score explainable and auditable' },
    ],
    workflow: [
      { label: 'New Lead', detail: 'Captured from website forms, inbound email and campaign landing pages.' },
      { label: 'Enrich', detail: 'Company size, role and intent signals appended from enrichment APIs.' },
      { label: 'AI Qualification', detail: 'Scored against explicit fit criteria; reasoning attached to every score.' },
      { label: 'Route to Sales', detail: 'Qualified leads enter the pipeline with a drafted context brief; the rest start nurture.' },
    ],
    inputs: [
      'Website contact and demo forms',
      'Inbound email enquiries',
      'Campaign and landing-page submissions',
      'Referral lead lists',
    ],
    outputs: [
      'Scored lead in CRM with qualification reasoning',
      'Sales notification with a drafted context brief (< 5 min)',
      'Nurture sequence enrollment for unqualified leads',
      'Weekly lead-quality summary report',
    ],
    benefits: [
      'No lead waits hours for a first response',
      'Consistent, transparent qualification criteria',
      'Sales spends time only on genuinely good fits',
      'Every score is explainable and auditable',
    ],
  },
  {
    slug: 'invoice-processing',
    title: 'Invoice Processing',
    tagline: 'Invoices filed themselves — validated, structured and on time.',
    summary:
      'Invoices arriving by email are parsed by AI into structured data, validated against the document totals, and filed automatically to the accounting sheet with the original attachment archived. Only genuine mismatches reach a human.',
    tools: ['n8n', 'OpenAI API', 'Google Sheets', 'Email Parsing'],
    gradient: 'from-pine via-fir to-ink',
    glyph: '<invoice/>',
    metrics: [
      { value: '2 wks', label: 'Build time' },
      { value: 'Any format', label: 'PDF, scans and email tables' },
      { value: 'Exception queue', label: 'Human review only for mismatches' },
      { value: '100%', label: 'Originals archived with entries' },
    ],
    workflow: [
      { label: 'Invoice Email', detail: 'Watched inbox captures every incoming attachment automatically.' },
      { label: 'AI Extraction', detail: 'Vendor, line items and totals extracted to structured JSON from any format.' },
      { label: 'Validation', detail: 'Totals cross-checked against the document; mismatches flagged to an exception queue.' },
      { label: 'Filing', detail: 'Normalized row appended to accounting sheet; original archived by vendor and month.' },
    ],
    inputs: [
      'Invoices received by email (PDF, scans, tables)',
      'Vendor billing portals via scheduled fetch',
      'Shared-drive invoice folders',
    ],
    outputs: [
      'Structured ledger row in the accounting sheet',
      'Exception-queue alert for validation mismatches',
      'Archived original document, organized by vendor',
      'Monthly summary of processed invoices and totals',
    ],
    benefits: [
      'Hours of manual entry replaced by review-only work',
      'Consistent, error-free accounting records',
      'Nothing gets lost — every document archived',
      'Faster vendor payment cycles',
    ],
  },
  {
    slug: 'content-repurposing',
    title: 'Content Repurposing',
    tagline: 'One article becomes a week of platform-native content.',
    summary:
      'A published article triggers the engine: key claims are extracted, platform-native drafts are generated with a shared voice guide, queued for quick human review, and scheduled automatically across four channels.',
    tools: ['n8n', 'LLM APIs', 'Airtable', 'Buffer API'],
    gradient: 'from-ink via-pine to-fir',
    glyph: '<content/>',
    metrics: [
      { value: '10 days', label: 'Build time' },
      { value: '4', label: 'Platforms covered' },
      { value: 'Human approval', label: 'Required before anything publishes' },
      { value: '1 voice guide', label: 'Shared style prompt across platforms' },
    ],
    workflow: [
      { label: 'Publish Article', detail: 'New or updated long-form piece detected as the source.' },
      { label: 'Extract Claims', detail: 'Key points, quotes and takeaways pulled from the piece.' },
      { label: 'Draft Variants', detail: 'Platform-native drafts generated with per-platform style rules and a shared voice guide.' },
      { label: 'Review & Schedule', detail: 'Drafts queued for human approval; approved pieces scheduled automatically.' },
    ],
    inputs: [
      'Published long-form articles and essays',
      'Newsletter archives',
      'Talk notes and webinar transcripts',
    ],
    outputs: [
      'Platform-native drafts in a review queue',
      'Scheduled posts across four channels',
      'Consistent voice via a shared style-guide prompt',
      'Weekly content-performance summary',
    ],
    benefits: [
      'Output limited by ideas, never by repurposing time',
      'Consistent presence on every audience platform',
      'Human review kept — AI drafts, you approve',
    ],
  },
]

export function getAutomationBySlug(slug: string): AutomationCaseStudy | undefined {
  return automationCaseStudies.find((a) => a.slug === slug)
}

export const automationStats: AutomationMetric[] = [
  { value: 'Map first', label: 'Your manual process is timed before anything is built' },
  { value: 'Human in the loop', label: 'Judgment stays with you; transfers and retyping get automated' },
  { value: 'Failure paths', label: 'Every automated step has a defined fallback and exception queue' },
  { value: 'Docs & handover', label: 'You own the workflow after delivery — with documentation' },
]

export const automationHowItWorks: { step: string; description: string }[] = [
  { step: 'Understand Your Process', description: 'We map the workflow step by step and find where the hours actually go.' },
  { step: 'Design the Automation', description: 'I design the flow with clear inputs, outputs, AI steps and failure paths.' },
  { step: 'Test & Refine', description: 'We run it on real cases, tune the AI steps and handle every edge case.' },
  { step: 'Deploy & Scale', description: 'It goes live with monitoring and documentation — and keeps running.' },
]

export const poweredByTools: string[] = ['n8n', 'Zapier', 'AI Workflows']
