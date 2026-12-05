import { rows, setting } from './store'
import type { records, settings } from './schema'
async function items<K extends keyof typeof records>(key: K, where = {}) {
  return (await rows(key, where)).map((row) => row.data)
}
async function page<K extends keyof typeof settings>(key: K) {
  return (await setting(key)).data
}

export async function publicContent() {
  const [
    allProjects,
    services,
    posts,
    automationCaseStudies,
    education,
    skillRows,
    certificates,
    contacts,
    heroCopy,
    ideaBannerCopy,
    about,
    recruiter,
    aiLab,
    navigation,
    socials,
    values,
    automationMeta,
    headings,
  ] = await Promise.all([
    items('project'),
    items('service'),
    items('blogPost', { published: true }),
    items('automationCaseStudy'),
    items('educationItem'),
    items('skill'),
    items('certificate'),
    items('contactInfo'),
    page('hero'),
    page('ideaBanner'),
    page('about'),
    page('recruiter'),
    page('aiLab'),
    page('navigation'),
    page('socials'),
    page('values'),
    page('automationMeta'),
    page('headings'),
  ])
  const record = contacts[0]
  const contact = {
    role: record.role,
    education: record.education,
    availability: record.availability,
    email: record.showEmail ? record.email : '',
    location: record.showLocation ? record.location : '',
    phone: record.showPhone ? record.phone : null,
  }
  return {
    allProjects,
    services,
    blogPosts: posts.map(({ sections, ...post }) => ({
      ...post,
      body: sections,
      views: post.views ?? undefined,
      flowTitle: post.flowTitle ?? undefined,
    })),
    automationCaseStudies,
    education,
    skills: skillRows.map((s) => s.name),
    certifications: certificates.map((s) => s.name),
    contact,
    heroCopy,
    ideaBannerCopy,
    about,
    recruiter: { ...recruiter, cvUrl: record.showCvPublic ? recruiter.cvUrl : null },
    aiLab,
    navigation,
    socials,
    values,
    automationMeta,
    headings,
  }
}
export type PublicContent = Awaited<ReturnType<typeof publicContent>>
