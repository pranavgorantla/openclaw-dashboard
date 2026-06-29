import { create } from 'zustand'

type UIState = {
  commandOpen:   boolean
  shortcutsOpen: boolean
  setCommandOpen:   (v: boolean) => void
  setShortcutsOpen: (v: boolean) => void
}

export const useUIState = create<UIState>(set => ({
  commandOpen:   false,
  shortcutsOpen: false,
  setCommandOpen:   v => set({ commandOpen: v }),
  setShortcutsOpen: v => set({ shortcutsOpen: v }),
}))
