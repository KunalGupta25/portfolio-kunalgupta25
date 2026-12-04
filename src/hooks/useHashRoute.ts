'use client'

import { useCallback, useEffect, useState } from 'react'

export interface HashRoute {
  /** Normalized path, e.g. "/projects/plexi-ai-study-hub". Empty string when no hash. */
  path: string
  /** Path segments, e.g. ["projects", "plexi-ai-study-hub"]. Empty when no hash. */
  segments: string[]
}

function parseHash(hash: string): HashRoute {
  const raw = hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  const segments = raw.split('/').filter(Boolean).map(decodeURIComponent)
  return { path: segments.length ? '/' + segments.join('/') : '', segments }
}

/**
 * Hash-based SPA router.
 * Reads window.location.hash, listens to 'hashchange', and exposes navigate().
 * Routes look like: #/home, #/about, #/projects/plexi-ai-study-hub
 */
export function useHashRoute() {
  const [route, setRoute] = useState<HashRoute>({ path: '', segments: [] })

  useEffect(() => {
    const update = () => setRoute(parseHash(window.location.hash))
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.hash = target
    }
  }, [])

  return { ...route, navigate }
}
