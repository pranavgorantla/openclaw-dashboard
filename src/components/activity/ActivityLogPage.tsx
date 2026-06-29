'use client'

import { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight, Info, AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { activityEvents, agents } from '@/lib/mock-data'
import { shortDateTime } from '@/lib/formatters'
import type { ActivityEvent } from '@/lib/mock-data'

const PAGE_SIZE = 15

const EVENT_TYPE_LABELS: Record<ActivityEvent['type'], string> = {
  task_started:         'Task started',
  task_completed:       'Task completed',
  task_failed:          'Task failed',
  integration_connected:'Integration connected',
  agent_created:        'Agent created',
  agent_paused:         'Agent paused',
  error:                'Error',
  user_login:           'User login',
}

const SEVERITY_ICON: Record<ActivityEvent['severity'], React.ReactNode> = {
  info:    <Info      className="h-4 w-4 text-blue-500" />,
  success: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
  error:   <XCircle   className="h-4 w-4 text-red-500" />,
}

const SEVERITY_ROW: Record<ActivityEvent['severity'], string> = {
  info:    '',
  success: '',
  warning: 'bg-amber-50/50 dark:bg-amber-950/10',
  error:   'bg-red-50/50 dark:bg-red-950/10',
}

const ACTOR_COLORS: Record<ActivityEvent['actorType'], string> = {
  agent:  'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  user:   'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400',
  system: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
}

const ALL_AGENTS = [{ id: 'all', name: 'All agents' }, ...agents.map(a => ({ id: a.id, name: a.name }))]
const ALL_TYPES  = [{ value: 'all', label: 'All types' }, ...Object.entries(EVENT_TYPE_LABELS).map(([v, l]) => ({ value: v, label: l }))]
const ALL_SEVERITY = [
  { value: 'all',     label: 'All severities' },
  { value: 'info',    label: 'Info' },
  { value: 'success', label: 'Success' },
  { value: 'warning', label: 'Warning' },
  { value: 'error',   label: 'Error' },
]

export function ActivityLogPage() {
  const [query,    setQuery]    = useState('')
  const [agentId,  setAgentId]  = useState('all')
  const [type,     setType]     = useState('all')
  const [severity, setSeverity] = useState('all')
  const [page,     setPage]     = useState(1)

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return [...activityEvents]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .filter(e => {
        if (agentId  !== 'all' && e.actorId !== agentId)  return false
        if (type     !== 'all' && e.type !== type)         return false
        if (severity !== 'all' && e.severity !== severity) return false
        if (q && !e.description.toLowerCase().includes(q) && !e.actorName.toLowerCase().includes(q)) return false
        return true
      })
  }, [query, agentId, type, severity])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const clampedPage = Math.min(page, totalPages)
  const slice = filtered.slice((clampedPage - 1) * PAGE_SIZE, clampedPage * PAGE_SIZE)

  const resetPage = () => setPage(1)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Activity Log</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Full audit trail of agent and system events.</p>
        </div>
        <Badge variant="outline" className="text-xs">
          {filtered.length} event{filtered.length !== 1 ? 's' : ''}
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9 h-9"
            placeholder="Search events…"
            value={query}
            onChange={e => { setQuery(e.target.value); resetPage() }}
          />
        </div>
        <Select value={agentId} onValueChange={v => { setAgentId(v); resetPage() }}>
          <SelectTrigger className="w-40 h-9"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ALL_AGENTS.map(a => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={v => { setType(v); resetPage() }}>
          <SelectTrigger className="w-44 h-9"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ALL_TYPES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={severity} onValueChange={v => { setSeverity(v); resetPage() }}>
          <SelectTrigger className="w-40 h-9"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ALL_SEVERITY.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
        {(query || agentId !== 'all' || type !== 'all' || severity !== 'all') && (
          <Button variant="ghost" size="sm" className="h-9" onClick={() => { setQuery(''); setAgentId('all'); setType('all'); setSeverity('all'); setPage(1) }}>
            Clear
          </Button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground w-8"></th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Timestamp</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Actor</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {slice.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-16 text-center text-sm text-muted-foreground">
                  No events match the current filters.
                </td>
              </tr>
            ) : slice.map(evt => (
              <tr key={evt.id} className={cn('hover:bg-muted/20 transition-colors', SEVERITY_ROW[evt.severity])}>
                <td className="pl-4 py-3 pr-0">
                  {SEVERITY_ICON[evt.severity]}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                  {shortDateTime(evt.timestamp)}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant="outline"
                    className={cn('text-[10px] h-5 capitalize', ACTOR_COLORS[evt.actorType])}
                  >
                    {evt.actorName}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-muted-foreground">
                    {EVENT_TYPE_LABELS[evt.type]}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm max-w-md">
                  {evt.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {filtered.length === 0 ? '0 events' : (
            `${(clampedPage - 1) * PAGE_SIZE + 1}–${Math.min(clampedPage * PAGE_SIZE, filtered.length)} of ${filtered.length} events`
          )}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            disabled={clampedPage <= 1}
            onClick={() => setPage(p => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="px-2 text-xs">Page {clampedPage} of {totalPages}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            disabled={clampedPage >= totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
