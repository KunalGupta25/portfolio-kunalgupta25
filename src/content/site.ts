import {
  Bot,
  BookOpen,
  Feather,
  Globe,
  Layers,
  Target,
  type LucideIcon,
} from 'lucide-react'

/* ---------------------------------- Types --------------------------------- */

export interface NavLink {
  label: string
  href: string
}

export interface Service {
  slug: string
  title: string
  tagline: string
  description: string
  icon: LucideIcon
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  /** Tailwind gradient classes for the CSS cover art */
  coverGradient: string
  /** Glyph rendered on the cover art */
  glyph: string
  featured: boolean
}

export interface ContactInfo {
  email: string
  location: string
  availability: string
  education: string
  role: string
}

/* ---------------------------------- Nav ----------------------------------- */

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#/home' },
  { label: 'Projects', href: '#/projects' },
  { label: 'Services', href: '#/services' },
  { label: 'AI Lab', href: '#/ai-lab' },
  { label: 'Blog', href: '#/blog' },
  { label: 'About', href: '#/about' },
  { label: 'For Recruiters', href: '#/recruiters' },
  { label: 'Contact', href: '#/contact' },
]

export const footerServiceLinks: NavLink[] = [
  { label: 'Business Website Development', href: '#/services/business-website-development' },
  { label: 'AI Automation', href: '#/services/ai-automation' },
  { label: 'White-Label Development', href: '#/services/white-label-development' },
]

export const footerQuickLinks: NavLink[] = [
  { label: 'Home', href: '#/home' },
  { label: 'Projects', href: '#/projects' },
  { label: 'About', href: '#/about' },
  { label: 'For Recruiters', href: '#/recruiters' },
  { label: 'Automation Lab', href: '#/automation-lab' },
  { label: 'Contact', href: '#/contact' },
]

/* -------------------------------- Services -------------------------------- */

export const services: Service[] = [
  {
    slug: 'business-website-development',
    title: 'Business Website Development',
    tagline: 'Modern, fast and reliable websites for your business or personal brand.',
    description:
      'Modern, fast and reliable websites for your business or personal brand — designed to convert visitors into customers.',
    icon: Globe,
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    tagline: 'Custom AI solutions to automate work, organize knowledge and improve productivity.',
    description:
      'Custom AI solutions to automate repetitive work, organize knowledge and improve productivity across your team.',
    icon: Bot,
  },
  {
    slug: 'white-label-development',
    title: 'White-Label Development',
    tagline: 'Reliable, production-ready web apps and AI solutions under your own brand.',
    description:
      'Reliable, production-ready web apps and AI solutions delivered under your own brand, end to end.',
    icon: Layers,
  },
]

/* -------------------------------- Projects -------------------------------- */

export const projects: Project[] = [
  {
    slug: 'anil-agro',
    title: 'Anil Agro',
    subtitle: 'Business Website',
    description:
      'A clean, professional website for a coconut and agro export business, SEO-ready and built to turn visitors into lead enquiries.',
    tags: ['Business Website', 'SEO', 'Lead Generation'],
    coverGradient: 'from-fir via-pine to-ink',
    glyph: '<agro/>',
    featured: true,
  },
  {
    slug: 'plexi-ai-study-hub',
    title: 'Plexi AI Study Hub',
    subtitle: 'AI Learning Platform',
    description:
      'An AI study platform built on RAG and MCP for grounded, personalized learning, with conversational knowledge spaces and a built-in AI tutor.',
    tags: ['AI Platform', 'RAG', 'MCP', 'Full-Stack'],
    coverGradient: 'from-brass via-bronze to-night',
    glyph: '<study/>',
    featured: true,
  },
  {
    slug: 'noteroot-ai',
    title: 'NoteRootAI',
    subtitle: 'Knowledge Management',
    description:
      'An office-first knowledge management app that captures, organizes and connects ideas with AI. Offline-first by design.',
    tags: ['Offline-first AI', 'Productivity', 'Knowledge'],
    coverGradient: 'from-ink via-fir to-pine',
    glyph: '<notes/>',
    featured: true,
  },
  {
    slug: 'ai-experiments',
    title: 'AI Experiments',
    subtitle: 'Research & Prototyping',
    description:
      'A space for exploring, testing and prototyping AI ideas, tools and capabilities, from quick prompts to full agentic workflows.',
    tags: ['Research', 'Experiments', 'Prototyping'],
    coverGradient: 'from-bronze via-brass to-night',
    glyph: '<lab/>',
    featured: true,
  },
]

/* --------------------------------- About ---------------------------------- */

export const skills: string[] = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'SQL',
  'AI/LLMs',
  'Automation',
]

export interface EducationItem {
  title: string
  institution: string
  period: string
  detail?: string
}

export const education: EducationItem[] = [
  {
    title: 'B.Tech, Computer Science and Engineering',
    institution: 'National Institute of Technology (NIT)',
    period: '2023 – 2027',
    detail: 'Undergraduate degree, graduating in 2027.',
  },
  {
    title: 'Senior Secondary (Class XII)',
    institution: 'CBSE',
    period: '2019 – 2023',
    detail: 'Completed higher secondary education with a focus on science and mathematics.',
  },
]

export const certifications: string[] = [
  'Generative AI with LLMs',
  'Full-Stack Web Development',
  'Python for Data Analysis',
]

export interface ValueItem {
  title: string
  description: string
  icon: LucideIcon
}

export const values: ValueItem[] = [
  {
    title: 'Build for Impact',
    description:
      'Every project should move a real metric — save hours, earn revenue, or remove friction.',
    icon: Target,
  },
  {
    title: 'Keep It Simple',
    description:
      'Simple, maintainable solutions beat clever complexity. Ship less, but ship it well.',
    icon: Feather,
  },
  {
    title: 'Keep Learning',
    description:
      'AI moves fast. I experiment constantly so the tools I build stay ahead of the curve.',
    icon: BookOpen,
  },
]

/* -------------------------------- Contact --------------------------------- */

export const contact: ContactInfo = {
  email: 'kunal@kunalgupta25.me',
  location: 'India',
  availability: 'Internship – Full-time from 2027',
  education: 'B.Tech CSE, NIT (2023 – 2027)',
  role: 'AI & Full-Stack Developer',
}

export const heroCopy = {
  name: 'Kunal Gupta',
  subtitle: 'I build websites, AI applications, and automations for businesses and teams.',
  positioning:
    'I turn ideas into working software — websites, AI products, and automations that save real hours every week.',
}

export const ideaBannerCopy = {
  title: 'Have an idea or a project in mind?',
  copy: 'Tell me what you are building. I will help you ship it, fast and well.',
  cta: 'Discuss Your Project',
}
