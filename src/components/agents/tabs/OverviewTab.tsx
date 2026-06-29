'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { activityEvents } from '@/lib/mock-data'
import { relativeTime, duration, currency, pct } from '@/lib/formatters'
import type { Agent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const MODEL_LABEL: Record<string, string> = {
  'claude-sonnet-4-6': 'Claude Sonnet 4.6',
  'claude-opus-4-8':   'Claude Opus 4.8',
  'claude-haiku-4-5':  'Claude Haiku 4.5',
  'gpt-5':             'GPT-5',
}

const EVT_COLORS: Record<string, string> = {
  task_completed: 'text-emerald-500',
  task_started:   'text-blue-500',
  task_failed:    'text-red-500',
  error:          'text-red-500',
}

export function OverviewTab({ agent }: { agent: Agent }) {
  const [promptOpen, setPromptOpen] = useState(false)

  const recentEvents = activityEvents
    .filter(e => e.actorId === agent.id)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5)

  const stats = [
    { label: 'Tasks Completed', value: agent.stats.tasksCompleted.toLocaleString() },
    { label: 'Avg Duration',    value: duration(agent.stats.avgDurationSec) },
    { label: 'Cost This Month', value: currency(agent.stats.costThisMonth) },
    { label: 'Success Rate',    value: pct(agent.stats.successRate) },
  ]

  return (
    <div className="space-y-5">
      {/* Description */}
      <Card>
        <CardContent className="p-5">
          <p className="text-sm leading-relaxed">{agent.description}</p>
        </CardContent>
      </Card>

      {/* System Prompt */}
      <Card>
        <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-semibold">System Prompt</CardTitle>
          <button
            onClick={() => setPromptOpen(v => !v)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {promptOpen ? <><ChevronUp className="h-3.5 w-3.5" />Collapse</> : <><ChevronDown className="h-3.5 w-3.5" />Expand</>}
          </button>
        </CardHeader>
        {promptOpen && (
          <CardContent className="pt-0 px-5 pb-5">
            <pre className="text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground bg-muted/50 rounded-md p-4 font-mono">
              {agent.systemPrompt}
            </pre>
          </CardContent>
        )}
      </Card>

      {/* Model config */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Model Configuration</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Model</span>
            <Badge variant="outline" className="font-mono text-xs">{MODEL_LABEL[agent.model] ?? agent.model}</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Temperature</span>
            <span className="font-medium tabular-nums">0.7</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Max tokens</span>
            <span className="font-medium tabular-nums">4,096</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Created</span>
            <span className="text-muted-foreground">{relativeTime(agent.createdAt)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
              <p className="text-2xl font-semibold mt-1 tabular-nums">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Recent Actions</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 divide-y divide-border">
          {recentEvents.length === 0
            ? <p className="text-sm text-muted-foreground py-4 text-center">No recent activity.</p>
            : recentEvents.map(evt => (
              <div key={evt.id} className="flex items-start gap-3 py-3">
                <span className={cn('text-xs mt-0.5', EVT_COLORS[evt.type] ?? 'text-muted-foreground')}>●</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-relaxed">{evt.description}</p>
                </div>
                <span className="text-[10px] text-muted-foreground shrink-0">{relativeTime(evt.timestamp)}</span>
              </div>
            ))
          }
        </CardContent>
      </Card>
    </div>
  )
}
