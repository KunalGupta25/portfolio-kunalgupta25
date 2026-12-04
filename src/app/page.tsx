'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from '@/components/site/Navbar'
import { Footer } from '@/components/site/Footer'
import { RouteSwitch } from '@/components/views'
import { useHashRoute } from '@/hooks/useHashRoute'

export default function Home() {
  const { path, segments } = useHashRoute()

  // Scroll to top whenever the hash route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [path])

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="flex-1" id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={path || 'home'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <RouteSwitch segments={segments} />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
