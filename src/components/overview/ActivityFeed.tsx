'use client'

import { CheckCircle2, XCircle, AlertCircle, Info, Plug, Bot, Pause, LogIn } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { activityEvents } from '@/lib/mock-data'
import { relativeTime } from '@/lib/formatters'
import type { ActivityEvent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

function EventIcon({ event }: { event: ActivityEvent }) {
  const base = 'h-4 w-4 shrink-0'
  switch (event.type) {
    case 'task_completed':     return <CheckCircle2 className={cn(base, 'text-emerald-500')} />
    case 'task_failed':        return <XCircle className={cn(base, 'text-red-500')} />
    case 'task_started':       return <Bot className={cn(base, 'text-blue-500')} />
    case 'error':              return <AlertCircle className={cn(base, 'text-red-500')} />
    case 'integration_connected': return <Plug className={cn(base, 'text-emerald-500')} />
    case 'agent_created':      return <Bot className={cn(base, 'text-blue-500')} />
    case 'agent_paused':       return <Pause className={cn(base, 'text-amber-500')} />
    case 'user_login':         return <LogIn className={cn(base, 'text-zinc-400')} />
    default:                   return <Info className={cn(base, 'text-zinc-400')} />
  }
}

const SEVERITY_DOT: Record<ActivityEvent['severity'], string> = {
  success: 'bg-emerald-400',
  error:   'bg-red-400',
  warning: 'bg-amber-400',
  info:    'bg-blue-400',
}

const sorted = [...activityEvents].sort(
  (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
).slice(0, 20)

export function ActivityFeed() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-semibold">Recent Activity</CardTitle>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs text-muted-foreground font-medium">Live</span>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[340px]">
          <ul className="divide-y divide-border">
            {sorted.map(evt => (
              <li key={evt.id} className="flex items-start gap-3 px-5 py-3 hover:bg-muted/30 transition-colors duration-100">
                <div className="mt-0.5">
                  <EventIcon event={evt} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-foreground">{evt.actorName}</span>
                    {evt.relatedEntity && (
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5 font-normal">
                        {evt.relatedEntity.type}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed truncate">
                    {evt.description}
                  </p>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap mt-0.5 shrink-0">
                  {relativeTime(evt.timestamp)}
                </span>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
