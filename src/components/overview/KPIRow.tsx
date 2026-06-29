'use client'

import { useOverviewConfig } from '@/store/overview-config'
import { KPICard } from './KPICard'

export function KPIRow() {
  const { slots, setSlot } = useOverviewConfig()

  return (
    <div className="grid grid-cols-4 gap-4">
      {slots.map((metric, i) => (
        <KPICard
          key={i}
          metricKey={metric}
          slotIndex={i as 0 | 1 | 2 | 3}
          onChangeMetric={setSlot}
        />
      ))}
    </div>
  )
}
