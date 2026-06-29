'use client'

import { useState } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { agents } from '@/lib/mock-data'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { currency, pct, duration } from '@/lib/formatters'
import { cn } from '@/lib/utils'

type SortKey = 'tasksCompleted' | 'successRate' | 'avgDurationSec' | 'costThisMonth'

function SortIcon({ col, current, dir }: { col: SortKey; current: SortKey; dir: 'asc' | 'desc' }) {
  if (col !== current) return <ArrowUpDown className="ml-1 h-3.5 w-3.5 text-muted-foreground/50" />
  return dir === 'asc'
    ? <ArrowUp   className="ml-1 h-3.5 w-3.5 text-primary" />
    : <ArrowDown className="ml-1 h-3.5 w-3.5 text-primary" />
}

// Simple inline bar for success rate
function RateBar({ value, max = 100 }: { value: number; max?: number }) {
  const pctVal = (value / max) * 100
  const color = value >= 95 ? 'bg-green-500' : value >= 85 ? 'bg-amber-500' : 'bg-red-500'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden max-w-20">
        <div className={cn('h-full rounded-full', color)} style={{ width: `${pctVal}%` }} />
      </div>
      <span className="text-xs tabular-nums w-12 text-right">{pct(value)}</span>
    </div>
  )
}

export function PerformanceTable() {
  const [sortKey, setSortKey] = useState<SortKey>('tasksCompleted')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const sort = (key: SortKey) => {
    if (key === sortKey) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const sorted = [...agents].sort((a, b) => {
    const av = a.stats[sortKey]
    const bv = b.stats[sortKey]
    return sortDir === 'desc' ? bv - av : av - bv
  })

  const th = (key: SortKey, label: string, cls = '') => (
    <th
      className={cn('px-4 py-3 text-left text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground select-none', cls)}
      onClick={() => sort(key)}
    >
      <div className="flex items-center">
        {label}<SortIcon col={key} current={sortKey} dir={sortDir} />
      </div>
    </th>
  )

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <table className="w-full">
        <thead className="bg-muted/30 border-b border-border">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Agent</th>
            {th('tasksCompleted',  'Tasks completed', '')}
            {th('successRate',     'Success rate',    '')}
            {th('avgDurationSec',  'Avg duration',    '')}
            {th('costThisMonth',   'Cost this month', '')}
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {sorted.map((agent, i) => (
            <tr key={agent.id} className="hover:bg-muted/20 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs text-muted-foreground w-4 text-right">{i + 1}</span>
                  <AgentAvatar name={agent.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium">{agent.name}</p>
                    <p className="text-[10px] text-muted-foreground">{agent.role}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-sm tabular-nums font-medium">
                {agent.stats.tasksCompleted.toLocaleString()}
              </td>
              <td className="px-4 py-3">
                <RateBar value={agent.stats.successRate} />
              </td>
              <td className="px-4 py-3 text-sm tabular-nums">
                {duration(agent.stats.avgDurationSec)}
              </td>
              <td className="px-4 py-3 text-sm tabular-nums">
                {currency(agent.stats.costThisMonth)}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={agent.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
