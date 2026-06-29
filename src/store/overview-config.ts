'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MetricKey } from './kpi-config'

type OverviewConfig = {
  slots: [MetricKey, MetricKey, MetricKey, MetricKey]
  setSlot: (idx: 0 | 1 | 2 | 3, metric: MetricKey) => void
}

export const useOverviewConfig = create<OverviewConfig>()(
  persist(
    set => ({
      slots: ['active_agents', 'tasks_today', 'success_rate', 'spend_month'],
      setSlot: (idx, metric) =>
        set(s => {
          const slots = [...s.slots] as [MetricKey, MetricKey, MetricKey, MetricKey]
          slots[idx] = metric
          return { slots }
        }),
    }),
    { name: 'openclaw-overview-config' }
  )
)
