import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

function readTheme() {
  try {
    return localStorage.getItem('home-prac-5:theme') || 'light'
  } catch {
    return 'light'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    try {
      localStorage.setItem('home-prac-5:theme', theme)
    } catch (error) {
      console.warn('Не удалось сохранить тему', error)
    }
  }, [theme])

  function toggleTheme() {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === null) throw new Error('useTheme нужно использовать внутри ThemeProvider')
  return context
}
