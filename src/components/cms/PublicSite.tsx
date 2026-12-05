'use client'
import { useEffect } from 'react'
import { Content } from './Content'
import type { PublicContent } from '@/lib/cms/public'
import { Navbar } from '@/components/site/Navbar'
import { Footer } from '@/components/site/Footer'
import { RouteSwitch } from '@/components/views'

export function PublicSite({ data, segments }: { data: PublicContent; segments: string[] }) {
  useEffect(() => {
    const hash = window.location.hash
    if (/^#\/[a-z0-9/-]*$/i.test(hash) && !hash.startsWith('#//')) {
      window.location.replace(hash === '#/home' ? '/' : hash.slice(1))
    }
  }, [])
  return (
    <Content.Provider value={data}>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <RouteSwitch segments={segments} />
        </main>
        <Footer />
      </div>
    </Content.Provider>
  )
}
