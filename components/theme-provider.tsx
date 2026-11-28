'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type Theme = 'light' | 'dark'
type ThemeContextValue = { theme: Theme; toggleTheme: () => void }

const STORAGE_KEY = 'ambedkar360-theme'
const ThemeContext = createContext<ThemeContextValue | null>(null)

function readPreferredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Storage may be unavailable in restricted browsing contexts.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const applyTheme = (nextTheme: Theme) => {
      document.documentElement.dataset.theme = nextTheme
      document.documentElement.style.colorScheme = nextTheme
      setTheme(nextTheme)
    }

    applyTheme(readPreferredTheme())

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemTheme = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) === null) {
          applyTheme(event.matches ? 'dark' : 'light')
        }
      } catch {
        applyTheme(event.matches ? 'dark' : 'light')
      }
    }
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) applyTheme(readPreferredTheme())
    }

    media.addEventListener('change', handleSystemTheme)
    window.addEventListener('storage', handleStorage)
    return () => {
      media.removeEventListener('change', handleSystemTheme)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme: () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark'
        try {
          window.localStorage.setItem(STORAGE_KEY, nextTheme)
        } catch {
          // The current page still changes theme when storage is unavailable.
        }
        document.documentElement.dataset.theme = nextTheme
        document.documentElement.style.colorScheme = nextTheme
        setTheme(nextTheme)
      },
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
