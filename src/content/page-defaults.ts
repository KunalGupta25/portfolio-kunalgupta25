import { featuredExperiments } from './experiments'
import { footerQuickLinks, navLinks } from './site'

export const pageDefaults = {
  headings: {
    projects: {
      heading: 'Real Projects. Real Impact.',
      intro:
        'From grounded AI platforms to automations that quietly save hours every week — here is everything I have built and shipped.',
    },
    services: {
      heading: 'Services I Offer — Build, Automate, and Scale Your Work.',
      intro:
        'Focused engagements with clear deliverables — from a fast business website to an automation that runs itself.',
    },
    blog: {
      heading: 'Ideas, Learnings & Builds.',
      intro:
        'Notes from building AI products, automations and side projects, including what broke along the way.',
    },
    contact: {
      heading: "Let's Work Together — Have a project, idea, or question?",
      intro:
        'Tell me what you are building — or what you need built — and I will get back to you with a clear next step.',
    },
    automations: {
      heading: 'Business Workflows with n8n, Zapier & AI',
      intro:
        'I connect your tools into workflows that run themselves — saving real hours every week, reliably and repeatably.',
    },
  },
  navigation: { navLinks, footerQuickLinks },
  about: {
    heading: "Hi, I'm Kunal Gupta",
    subtitle: 'I build software that removes repetitive work.',
    story:
      'I started coding during lockdown. Today I study computer science with an AI specialization at Parul University, Vadodara, and build websites, AI tools and automations.',
    closing: 'I like automating repetitive work so I can spend more time building.',
  },
  recruiter: {
    intro:
      'I study computer science with an AI specialization at Parul University, Vadodara. I graduate in 2027 and build websites, AI applications and automations.',
    cvUrl: '',
  },
  aiLab: {
    heading: 'Experiments, Tools & Research.',
    intro: 'A working lab for AI experiments, demos and research.',
    experiments: featuredExperiments,
  },
  socials: {
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kunalgupta25' },
      { label: 'GitHub', href: 'https://github.com/KunalGupta25' },
    ],
  },
}
