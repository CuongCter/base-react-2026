import { useEffect, useSyncExternalStore } from 'react'

import { usePreferencesStore, type Theme } from '@/stores/preferences-store'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function subscribeSystemTheme(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSystemIsDark() {
  return window.matchMedia(DARK_QUERY).matches
}

export function useTheme() {
  const theme = usePreferencesStore((state) => state.theme)
  const setTheme = usePreferencesStore((state) => state.setTheme)
  const systemIsDark = useSyncExternalStore(subscribeSystemTheme, getSystemIsDark)
  const resolvedTheme: Exclude<Theme, 'system'> =
    theme === 'system' ? (systemIsDark ? 'dark' : 'light') : theme

  return { theme, setTheme, resolvedTheme }
}

/** Keeps the `dark` class on <html> in sync with the current preference. Mount once. */
export function useApplyTheme() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
  }, [resolvedTheme])
}
