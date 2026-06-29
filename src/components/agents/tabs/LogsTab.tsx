'use client'

import { CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react'
import { activityEvents } from '@/lib/mock-data'
import { shortDateTime } from '@/lib/formatters'
import type { Agent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const SEVERITY_ICON = {
  success: CheckCircle2,
  error:   XCircle,
  warning: AlertCircle,
  info:    Info,
}

const SEVERITY_COLOR = {
  success: 'text-emerald-500',
  error:   'text-red-500',
  warning: 'text-amber-500',
  info:    'text-blue-400',
}

export function LogsTab({ agent }: { agent: Agent }) {
  const logs = activityEvents
    .filter(e => e.actorId === agent.id || e.relatedEntity?.id === agent.id)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  if (logs.length === 0) {
    return <p className="text-center py-16 text-sm text-muted-foreground">No log entries for this agent.</p>
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="divide-y divide-border">
        {logs.map(evt => {
          const Icon = SEVERITY_ICON[evt.severity]
          return (
            <div key={evt.id} className="flex items-start gap-3 px-5 py-3 hover:bg-muted/20 transition-colors">
              <Icon className={cn('h-4 w-4 mt-0.5 shrink-0', SEVERITY_COLOR[evt.severity])} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium">{evt.type.replace(/_/g, ' ')}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{evt.description}</p>
              </div>
              <span className="text-[10px] text-muted-foreground whitespace-nowrap shrink-0 mt-0.5">
                {shortDateTime(evt.timestamp)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
