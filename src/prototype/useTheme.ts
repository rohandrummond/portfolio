import { useState, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

const storageKey = 'theme'
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

function subscribe(onChange: () => void) {
  prefersDark.addEventListener('change', onChange)
  return () => prefersDark.removeEventListener('change', onChange)
}

function readBrowserTheme(): Theme {
  return prefersDark.matches ? 'dark' : 'light'
}

function readSavedTheme(): Theme | null {
  const saved = localStorage.getItem(storageKey)
  return saved === 'light' || saved === 'dark' ? saved : null
}

export function useTheme() {
  const browserTheme = useSyncExternalStore(subscribe, readBrowserTheme)
  const [savedTheme, setSavedTheme] = useState(readSavedTheme)
  const theme = savedTheme ?? browserTheme
  const otherTheme: Theme = theme === 'dark' ? 'light' : 'dark'

  const switchTheme = () => {
    // Going back to the browser's own theme makes the page follow the browser again
    if (otherTheme === browserTheme) {
      localStorage.removeItem(storageKey)
      setSavedTheme(null)
    } else {
      localStorage.setItem(storageKey, otherTheme)
      setSavedTheme(otherTheme)
    }
  }

  return { theme, otherTheme, switchTheme }
}
