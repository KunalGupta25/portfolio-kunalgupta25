'use client'

import { AboutView } from '@/components/views/AboutView'
import { AdminView } from '@/components/admin/AdminView'
import { AILabView } from '@/components/views/AILabView'
import { AutomationDetailView } from '@/components/views/AutomationDetailView'
import { AutomationLabView } from '@/components/views/AutomationLabView'
import { BlogDetailView } from '@/components/views/BlogDetailView'
import { BlogView } from '@/components/views/BlogView'
import { BookConsultationView } from '@/components/views/BookConsultationView'
import { ContactView } from '@/components/views/ContactView'
import { HomeView } from '@/components/views/HomeView'
import { PlaceholderView } from '@/components/views/PlaceholderView'
import { PortalView } from '@/components/portal/PortalView'
import { PrivacyView } from '@/components/views/PrivacyView'
import { ProjectDetailView } from '@/components/views/ProjectDetailView'
import { ProjectsView } from '@/components/views/ProjectsView'
import { RecruitersView } from '@/components/views/RecruitersView'
import { ServiceDetailView } from '@/components/views/ServiceDetailView'
import { ServicesView } from '@/components/views/ServicesView'
import { StartProjectView } from '@/components/views/StartProjectView'
import { TermsView } from '@/components/views/TermsView'

/**
 * SPA route switch. The first hash segment decides the view; the second
 * segment (when present) is a slug for detail views.
 * Routes: #/home, #/about, #/recruiters, #/projects/[slug], #/services/[slug],
 * #/automation-lab/[slug], #/ai-lab, #/blog/[slug], #/contact, #/start-project,
 * #/book-consultation, #/privacy, #/terms, #/portal, #/admin.
 * All other routes render a placeholder until their build phase lands.
 */
export function RouteSwitch({ segments }: { segments: string[] }) {
  const root = segments[0] ?? 'home'
  const slug = segments[1]

  switch (root) {
    case 'home':
      return <HomeView />
    case 'about':
      return <AboutView />
    case 'recruiters':
      return <RecruitersView />
    case 'projects':
      return slug ? <ProjectDetailView slug={slug} /> : <ProjectsView />
    case 'services':
      return slug ? <ServiceDetailView slug={slug} /> : <ServicesView />
    case 'automation-lab':
      return slug ? <AutomationDetailView slug={slug} /> : <AutomationLabView />
    case 'ai-lab':
      return <AILabView />
    case 'blog':
      return slug ? <BlogDetailView slug={slug} /> : <BlogView />
    case 'contact':
      return <ContactView />
    case 'start-project':
      return <StartProjectView />
    case 'book-consultation':
      return <BookConsultationView />
    case 'privacy':
      return <PrivacyView />
    case 'terms':
      return <TermsView />
    case 'portal':
      return <PortalView />
    case 'admin':
      return <AdminView />
    default:
      return <PlaceholderView route={root} />
  }
}
