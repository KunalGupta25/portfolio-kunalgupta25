'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Toaster } from '@/components/ui/sonner'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{ resolvedTheme: Theme; setTheme: (theme: Theme) => void }>(null!)

export function useTheme() {
  return useContext(ThemeContext)
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light')
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const initial = saved === 'dark' ? 'dark' : 'light'
    setThemeState(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])
  const setTheme = (value: Theme) => {
    setThemeState(value)
    localStorage.setItem('theme', value)
    document.documentElement.classList.toggle('dark', value === 'dark')
  }
  return (
    <ThemeContext.Provider value={{ resolvedTheme: theme, setTheme }}>
      {children}
      <Toaster position="bottom-right" />
    </ThemeContext.Provider>
  )
}
