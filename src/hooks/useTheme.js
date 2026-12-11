import { useCallback, useState } from 'react'

const BG = { light: '#FAF6EF', dark: '#1C1612' }

// Light / dark theme. The initial value is set by the inline script in index.html.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  const toggle = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BG[next])
    try {
      localStorage.setItem('theme', next)
    } catch {
      // private mode: the choice just is not remembered
    }
    setTheme(next)
  }, [])

  return [theme, toggle]
}
