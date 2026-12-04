import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'

interface PreferencesState {
  theme: Theme
  setTheme: (theme: Theme) => void
}

/**
 * UI preferences persisted in localStorage.
 * NOTE: the storage key and shape are read by the inline script in index.html
 * to apply the theme before the first paint.
 */
export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'app-preferences',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)
