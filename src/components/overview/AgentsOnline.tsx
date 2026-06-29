'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { agents } from '@/lib/mock-data'
import { relativeTime } from '@/lib/formatters'
import { cn } from '@/lib/utils'

const STATUS_DOT: Record<string, string> = {
  active: 'bg-emerald-400 shadow-emerald-400/50 shadow-sm',
  idle:   'bg-zinc-400',
  paused: 'bg-amber-400',
  error:  'bg-red-400',
}

const STATUS_ORDER: Record<string, number> = { active: 0, idle: 1, paused: 2, error: 3 }

const sorted = [...agents].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status])

export function AgentsOnline() {
  const activeCount = agents.filter(a => a.status === 'active').length

  return (
    <Card className="h-full">
      <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-semibold">Agents</CardTitle>
        <span className="text-xs text-muted-foreground">
          <span className="font-medium text-emerald-600 dark:text-emerald-400">{activeCount}</span> active
        </span>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[340px]">
          <ul className="divide-y divide-border">
            {sorted.map(agent => (
              <li key={agent.id}>
                <Link
                  href={`/agents/${agent.id}`}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-muted/30 transition-colors duration-100"
                >
                  <div className="relative shrink-0">
                    <AgentAvatar name={agent.name} size="md" />
                    <span
                      className={cn(
                        'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card',
                        STATUS_DOT[agent.status]
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{agent.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{agent.role}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] text-muted-foreground">{relativeTime(agent.lastActiveAt)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
