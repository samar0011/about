import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { playLampClick } from '../lib/sounds'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sk-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('sk-theme', theme)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      lampOn: theme === 'dark',
      toggleTheme() {
        setTheme((current) => {
          const next = current === 'dark' ? 'light' : 'dark'
          playLampClick(next === 'dark')
          return next
        })
      },
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
