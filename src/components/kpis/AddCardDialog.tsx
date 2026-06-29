'use client'

import { useState } from 'react'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { METRIC_META, computeMetric } from '@/lib/metrics'
import { cn } from '@/lib/utils'
import type { MetricKey, ViewMode } from '@/store/kpi-config'

const ALL_METRICS = Object.keys(METRIC_META) as MetricKey[]

export function AddCardDialog({
  open, onOpenChange, usedMetrics, onAdd,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  usedMetrics: MetricKey[]
  onAdd: (metric: MetricKey, viewMode: ViewMode) => void
}) {
  const [selected, setSelected] = useState<MetricKey | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('number')

  const available = ALL_METRICS.filter(m => !usedMetrics.includes(m))

  const handleAdd = () => {
    if (!selected) return
    onAdd(selected, viewMode)
    setSelected(null)
    setViewMode('number')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Add metric</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <div className="space-y-1.5">
            {available.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                All metrics are already on the board.
              </p>
            ) : (
              <div className="space-y-1 max-h-56 overflow-y-auto">
                {available.map(m => {
                  const meta   = METRIC_META[m]
                  const metric = computeMetric(m)
                  return (
                    <button
                      key={m}
                      onClick={() => setSelected(m)}
                      className={cn(
                        'w-full text-left rounded-lg border px-3 py-2.5 transition-colors',
                        selected === m
                          ? 'border-primary bg-primary/8'
                          : 'border-border hover:border-primary/30 hover:bg-muted/40'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{meta.label}</p>
                        <p className="text-sm font-bold tabular-nums">{metric.formatted}</p>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{meta.description}</p>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {selected && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground">Display as</p>
              <div className="grid grid-cols-4 gap-2">
                {(['number', 'line', 'bar', 'area'] as ViewMode[]).map(vm => (
                  <button
                    key={vm}
                    onClick={() => setViewMode(vm)}
                    className={cn(
                      'rounded-md border py-1.5 text-xs font-medium capitalize transition-colors',
                      viewMode === vm
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/40 text-muted-foreground'
                    )}
                  >
                    {vm}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!selected} onClick={handleAdd}>Add to board</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
