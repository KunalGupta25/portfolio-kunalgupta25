'use client'
import { createContext, useContext } from 'react'
import { Bot, Globe, Layers, Target, Feather, BookOpen } from 'lucide-react'
import type { PublicContent } from '@/lib/cms/public'

export const Content = createContext<PublicContent | null>(null)
const icons = { Bot, Globe, Layers, Target, Feather, BookOpen }
export function useContent() {
  const data = useContext(Content)
  if (!data) throw new Error('Missing portfolio content')
  const services = data.services.map((s) => ({ ...s, icon: icons[s.iconName] }))
  return {
    ...data,
    services,
    values: data.values.map((v) => ({ ...v, icon: icons[v.iconName] })),
    projects: data.allProjects.filter((p) => p.featured),
    ...data.navigation,
    footerServiceLinks: services.map((s) => ({ label: s.title, href: '/services/' + s.slug })),
    automationStats: data.automationMeta.stats,
    automationHowItWorks: data.automationMeta.howItWorks,
    poweredByTools: data.automationMeta.poweredBy,
  }
}
