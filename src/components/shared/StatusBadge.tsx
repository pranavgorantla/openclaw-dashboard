import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type Status = 'active' | 'idle' | 'paused' | 'error' | 'running' | 'queued' | 'completed' | 'failed' | 'scheduled'

const MAP: Record<Status, { label: string; className: string }> = {
  active:    { label: 'Active',    className: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800' },
  idle:      { label: 'Idle',      className: 'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700' },
  paused:    { label: 'Paused',    className: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800' },
  error:     { label: 'Error',     className: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800' },
  running:   { label: 'Running',   className: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800' },
  queued:    { label: 'Queued',    className: 'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400' },
  completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400' },
  failed:    { label: 'Failed',    className: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400' },
  scheduled: { label: 'Scheduled', className: 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950 dark:text-violet-400' },
}

export function StatusBadge({ status }: { status: Status }) {
  const cfg = MAP[status] ?? { label: status, className: '' }
  return (
    <Badge variant="outline" className={cn('text-xs font-medium capitalize', cfg.className)}>
      {cfg.label}
    </Badge>
  )
}
