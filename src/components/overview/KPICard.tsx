'use client'

import { Settings, TrendingUp, TrendingDown } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { computeMetric, METRIC_META } from '@/lib/metrics'
import type { MetricKey } from '@/store/kpi-config'
import { cn } from '@/lib/utils'

const ALL_METRICS: MetricKey[] = [
  'active_agents', 'tasks_today', 'success_rate', 'spend_month',
  'avg_duration', 'tokens_consumed', 'integration_calls', 'error_rate', 'time_saved',
]

interface KPICardProps {
  metricKey: MetricKey
  slotIndex: 0 | 1 | 2 | 3
  onChangeMetric: (idx: 0 | 1 | 2 | 3, metric: MetricKey) => void
}

export function KPICard({ metricKey, slotIndex, onChangeMetric }: KPICardProps) {
  const metric = computeMetric(metricKey)
  const meta = METRIC_META[metricKey]
  const isUp = metric.change >= 0
  const isGood = meta.lowerIsBetter ? !isUp : isUp
  const changeColor = isGood ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
  const trendColor = isGood ? '#10b981' : '#ef4444'

  return (
    <Card className="group relative overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {meta.label}
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 rounded p-0.5 hover:bg-muted focus:opacity-100 focus:outline-none">
                <Settings className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="text-xs">Swap metric</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {ALL_METRICS.map(m => (
                <DropdownMenuItem
                  key={m}
                  onClick={() => onChangeMetric(slotIndex, m)}
                  className={cn('text-sm', m === metricKey && 'text-primary font-medium')}
                >
                  {METRIC_META[m].label}
                  {m === metricKey && <span className="ml-auto text-primary">✓</span>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-2">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">{metric.formatted}</p>
        </div>

        <div className="mt-3 h-12 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={metric.sparkline} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
              <defs>
                <linearGradient id={`kpi-grad-${slotIndex}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke="#2563eb"
                strokeWidth={1.5}
                fill={`url(#kpi-grad-${slotIndex})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          {isUp ? (
            <TrendingUp className={cn('h-3 w-3', isGood ? 'text-emerald-500' : 'text-red-500')} />
          ) : (
            <TrendingDown className={cn('h-3 w-3', isGood ? 'text-emerald-500' : 'text-red-500')} />
          )}
          <span className={cn('text-xs font-medium tabular-nums', changeColor)}>
            {isUp ? '+' : ''}{metric.change.toFixed(1)}%
          </span>
          <span className="text-xs text-muted-foreground">{meta.changeLabel}</span>
        </div>
      </CardContent>
    </Card>
  )
}
