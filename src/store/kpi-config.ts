import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type MetricKey =
  | 'active_agents'
  | 'tasks_today'
  | 'success_rate'
  | 'spend_month'
  | 'avg_duration'
  | 'tokens_consumed'
  | 'integration_calls'
  | 'error_rate'
  | 'time_saved'

export type ViewMode = 'number' | 'line' | 'bar' | 'area'

export type KPICard = {
  id: string
  metric: MetricKey
  viewMode: ViewMode
  size: 'sm' | 'md' | 'lg'
}

const DEFAULT_CARDS: KPICard[] = [
  { id: 'kpi-1', metric: 'active_agents', viewMode: 'number', size: 'sm' },
  { id: 'kpi-2', metric: 'tasks_today', viewMode: 'number', size: 'sm' },
  { id: 'kpi-3', metric: 'success_rate', viewMode: 'number', size: 'sm' },
  { id: 'kpi-4', metric: 'spend_month', viewMode: 'number', size: 'sm' },
  { id: 'kpi-5', metric: 'avg_duration', viewMode: 'area', size: 'md' },
  { id: 'kpi-6', metric: 'integration_calls', viewMode: 'bar', size: 'md' },
]

type KPIStore = {
  cards: KPICard[]
  setCards: (cards: KPICard[]) => void
  updateCard: (id: string, updates: Partial<KPICard>) => void
  addCard: (card: KPICard) => void
  removeCard: (id: string) => void
}

export const useKPIStore = create<KPIStore>()(
  persist(
    set => ({
      cards: DEFAULT_CARDS,
      setCards: cards => set({ cards }),
      updateCard: (id, updates) =>
        set(s => ({ cards: s.cards.map(c => c.id === id ? { ...c, ...updates } : c) })),
      addCard: card => set(s => ({ cards: [...s.cards, card] })),
      removeCard: id => set(s => ({ cards: s.cards.filter(c => c.id !== id) })),
    }),
    { name: 'openclaw-kpi-config' }
  )
)
