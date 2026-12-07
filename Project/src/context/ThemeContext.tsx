import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { z } from 'zod'
import { useLocalStorage } from '../hooks/useLocalStorage'

const themeSchema = z.enum(['light', 'dark'])
type Theme = z.infer<typeof themeSchema>

const ThemeContext = createContext<{
  theme: Theme
  setTheme: (theme: Theme) => void
} | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('project:theme', 'light', themeSchema)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme требует ThemeProvider')
  return context
}
