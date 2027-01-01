import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Preferences {
  light: boolean
  telugu: boolean
  recent: string[]
  theme: () => void
  language: () => void
  remember: (url: string) => void
}
export const usePrefs = create<Preferences>()(
  persist(
    (set) => ({
      light: false,
      telugu: false,
      recent: [],
      theme: () => set((s) => ({ light: !s.light })),
      language: () => set((s) => ({ telugu: !s.telugu })),
      remember: (url) =>
        set((s) => ({ recent: [url, ...s.recent.filter((x) => x !== url)].slice(0, 6) })),
    }),
    { name: 'netamap' },
  ),
)
export const useSearch = create<{ open: boolean; show: (open: boolean) => void }>((set) => ({
  open: false,
  show: (open) => set({ open }),
}))
export function useText() {
  const te = usePrefs((s) => s.telugu)
  return (english: string, telugu: string) => (te ? telugu : english)
}
