'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { tasks } from '@/lib/mock-data'
import { relativeTime, shortDateTime, duration } from '@/lib/formatters'
import type { Agent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const PRIORITY_COLORS: Record<string, string> = {
  urgent: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400',
  high:   'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400',
  normal: 'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400',
  low:    'bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-500',
}

export function TasksTab({ agent }: { agent: Agent }) {
  const agentTasks = tasks
    .filter(t => t.agentId === agent.id)
    .sort((a, b) => {
      const ta = a.lastRunAt ?? a.nextRunAt ?? ''
      const tb = b.lastRunAt ?? b.nextRunAt ?? ''
      return tb.localeCompare(ta)
    })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{agentTasks.length} tasks assigned to {agent.name}</p>
        <Button size="sm" onClick={() => toast.info('New task dialog — coming in Phase 4')}>
          <Plus className="h-4 w-4 mr-1.5" />Assign New Task
        </Button>
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5">Task</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Last Run</TableHead>
              <TableHead>Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agentTasks.map(task => (
              <TableRow key={task.id} className="h-12 hover:bg-muted/30">
                <TableCell className="pl-5">
                  <p className="text-sm font-medium truncate max-w-xs">{task.name}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{task.type.replace('_', ' ')}</p>
                </TableCell>
                <TableCell><StatusBadge status={task.status} /></TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn('text-[10px] h-4 capitalize', PRIORITY_COLORS[task.priority])}>
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground capitalize">{task.type.replace('_', ' ')}</TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.lastRunAt ? shortDateTime(task.lastRunAt) : '—'}
                </TableCell>
                <TableCell className="text-xs tabular-nums">
                  {task.durationSec ? duration(task.durationSec) : '—'}
                </TableCell>
              </TableRow>
            ))}
            {agentTasks.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground text-sm">
                  No tasks assigned to this agent yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
