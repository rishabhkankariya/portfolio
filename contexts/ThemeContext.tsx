'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  resetToSystem: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

function applyThemeToDOM(resolved: Theme, storedOverride: Theme | null) {
  const root = document.documentElement
  root.setAttribute('data-theme', resolved)
  if (resolved === 'dark') {
    root.classList.add('dark')
    root.classList.remove('light')
  } else {
    root.classList.add('light')
    root.classList.remove('dark')
  }

  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute('content', storedOverride ?? 'light dark')
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const syncFromEnvironment = () => {
      try {
        const stored = localStorage.getItem('color-scheme') as Theme | null
        const legacy = localStorage.getItem('theme') as Theme | null
        const override = stored === 'light' || stored === 'dark'
          ? stored
          : legacy === 'light' || legacy === 'dark'
          ? legacy
          : null

        const resolved: Theme = override ?? (mediaQuery.matches ? 'dark' : 'light')
        setTheme(resolved)
        applyThemeToDOM(resolved, override)
      } catch {
        const resolved: Theme = mediaQuery.matches ? 'dark' : 'light'
        setTheme(resolved)
        applyThemeToDOM(resolved, null)
      }
    }

    syncFromEnvironment()

    const handleMediaChange = (e: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem('color-scheme')
        if (!stored) {
          const resolved: Theme = e.matches ? 'dark' : 'light'
          setTheme(resolved)
          applyThemeToDOM(resolved, null)
        }
      } catch {
        const resolved: Theme = e.matches ? 'dark' : 'light'
        setTheme(resolved)
        applyThemeToDOM(resolved, null)
      }
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' || e.key === 'theme') {
        syncFromEnvironment()
      }
    }

    mediaQuery.addEventListener('change', handleMediaChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const toggleTheme = () => {
    const target: Theme = theme === 'light' ? 'dark' : 'light'
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const systemTheme: Theme = systemPrefersDark ? 'dark' : 'light'

    try {
      if (target === systemTheme) {
        localStorage.removeItem('color-scheme')
        localStorage.removeItem('theme')
        applyThemeToDOM(target, null)
      } else {
        localStorage.setItem('color-scheme', target)
        localStorage.setItem('theme', target)
        applyThemeToDOM(target, target)
      }
    } catch {
      applyThemeToDOM(target, target)
    }

    setTheme(target)
  }

  const resetToSystem = () => {
    const systemTheme: Theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    try {
      localStorage.removeItem('color-scheme')
      localStorage.removeItem('theme')
    } catch {}
    setTheme(systemTheme)
    applyThemeToDOM(systemTheme, null)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, resetToSystem }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
