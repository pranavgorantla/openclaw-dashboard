'use client'

import { useMemo } from 'react'
import { X, GripVertical, TrendingUp, TrendingDown, Hash, BarChart2, AreaChart, Activity } from 'lucide-react'
import {
  AreaChart as ReAreaChart, Area,
  LineChart, Line,
  BarChart, Bar,
  ResponsiveContainer, Tooltip, YAxis,
} from 'recharts'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { computeMetric, METRIC_META } from '@/lib/metrics'
import type { KPICard, ViewMode } from '@/store/kpi-config'

const VIEW_ICONS: Record<ViewMode, React.ReactNode> = {
  number: <Hash className="h-3.5 w-3.5" />,
  line:   <Activity className="h-3.5 w-3.5" />,
  bar:    <BarChart2 className="h-3.5 w-3.5" />,
  area:   <AreaChart className="h-3.5 w-3.5" />,
}

const SIZE_LABELS = { sm: '1×', md: '2×', lg: 'Wide' } as const

function MiniChart({ data, viewMode, color = '#3b82f6' }: {
  data: { v: number }[]; viewMode: ViewMode; color?: string
}) {
  const h = 64
  if (viewMode === 'number') {
    return (
      <ResponsiveContainer width="100%" height={40}>
        <LineChart data={data}>
          <YAxis domain={['auto', 'auto']} hide />
          <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    )
  }
  if (viewMode === 'line') {
    return (
      <ResponsiveContainer width="100%" height={h}>
        <LineChart data={data}>
          <YAxis domain={['auto', 'auto']} hide />
          <Tooltip content={() => null} />
          <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={{ r: 2, fill: color }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    )
  }
  if (viewMode === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={h}>
        <BarChart data={data} barSize={10}>
          <YAxis domain={['auto', 'auto']} hide />
          <Bar dataKey="v" fill={color} radius={[2, 2, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    )
  }
  return (
    <ResponsiveContainer width="100%" height={h}>
      <ReAreaChart data={data}>
        <YAxis domain={['auto', 'auto']} hide />
        <Area type="monotone" dataKey="v" stroke={color} fill={`${color}22`} strokeWidth={2} dot={false} isAnimationActive={false} />
      </ReAreaChart>
    </ResponsiveContainer>
  )
}

export function GridKPICard({
  card, editMode,
  onRemove, onUpdateViewMode, onUpdateSize,
  dragHandleProps,
  isDragging, isOver,
}: {
  card: KPICard
  editMode: boolean
  onRemove: () => void
  onUpdateViewMode: (v: ViewMode) => void
  onUpdateSize: (s: 'sm' | 'md' | 'lg') => void
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>
  isDragging?: boolean
  isOver?: boolean
}) {
  const meta   = METRIC_META[card.metric]
  const metric = useMemo(() => computeMetric(card.metric), [card.metric])
  const positive = metric.change >= 0
  const lowerIsBetter = meta.lowerIsBetter ?? false
  const isGood = lowerIsBetter ? !positive : positive

  return (
    <div
      className={cn(
        'relative rounded-xl border border-border bg-card p-4 transition-all select-none',
        card.size === 'sm' && 'col-span-1',
        card.size === 'md' && 'col-span-2',
        card.size === 'lg' && 'col-span-4',
        editMode && 'ring-2 ring-primary/20',
        isDragging && 'opacity-40',
        isOver && 'ring-2 ring-primary',
      )}
    >
      {/* Edit mode: drag handle + remove */}
      {editMode && (
        <>
          <div
            {...dragHandleProps}
            className="absolute top-2 left-2 cursor-grab text-muted-foreground/40 hover:text-muted-foreground transition-colors"
          >
            <GripVertical className="h-4 w-4" />
          </div>
          <button
            onClick={onRemove}
            className="absolute top-2 right-2 rounded-full h-5 w-5 flex items-center justify-center bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </>
      )}

      {/* Content */}
      <div className={cn('space-y-1', editMode && 'pl-4 pr-2')}>
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{meta.label}</p>
        <div className="flex items-end justify-between gap-2">
          <p className="text-2xl font-bold tabular-nums">{metric.formatted}</p>
          {metric.change !== 0 && (
            <div className={cn(
              'flex items-center gap-0.5 text-[11px] font-medium mb-0.5',
              isGood ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'
            )}>
              {positive
                ? <TrendingUp className="h-3 w-3" />
                : <TrendingDown className="h-3 w-3" />
              }
              {Math.abs(metric.change)}%
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="mt-2">
        <MiniChart data={metric.sparkline} viewMode={card.viewMode} />
      </div>

      {/* Edit mode controls */}
      {editMode && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
          {/* View mode */}
          <div className="flex gap-1">
            {(['number', 'line', 'bar', 'area'] as ViewMode[]).map(vm => (
              <button
                key={vm}
                onClick={() => onUpdateViewMode(vm)}
                title={vm}
                className={cn(
                  'h-6 w-6 rounded flex items-center justify-center text-[10px] transition-colors',
                  card.viewMode === vm
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {VIEW_ICONS[vm]}
              </button>
            ))}
          </div>
          {/* Size */}
          <div className="flex gap-1">
            {(['sm', 'md', 'lg'] as const).map(sz => (
              <button
                key={sz}
                onClick={() => onUpdateSize(sz)}
                className={cn(
                  'h-6 px-2 rounded text-[10px] font-medium transition-colors',
                  card.size === sz
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {SIZE_LABELS[sz]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
