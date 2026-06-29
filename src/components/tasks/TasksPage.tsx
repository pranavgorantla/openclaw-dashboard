'use client'

import { useState } from 'react'
import { Plus, MoreHorizontal, Play, Pause, Trash2, RefreshCw, UserCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { NewTaskDialog } from './NewTaskDialog'
import { tasks as ALL_TASKS, agents, getAgentById } from '@/lib/mock-data'
import { shortDateTime, relativeTime, duration } from '@/lib/formatters'
import {
  activeTasks, scheduledTasks, recurringTasks, completedTasks,
  describeCron, PRIORITY_BADGE,
} from '@/lib/task-utils'
import { cn } from '@/lib/utils'
import type { Task } from '@/lib/mock-data'

// ─── Shared pieces ────────────────────────────────────────────────────────────

function AgentCell({ agentId }: { agentId: string }) {
  const agent = getAgentById(agentId)
  if (!agent) return <span className="text-muted-foreground text-sm">—</span>
  return (
    <div className="flex items-center gap-2">
      <AgentAvatar name={agent.name} size="sm" />
      <div>
        <p className="text-xs font-medium">{agent.name}</p>
        <p className="text-[10px] text-muted-foreground">{agent.role}</p>
      </div>
    </div>
  )
}

function PriorityBadge({ priority }: { priority: string }) {
  return (
    <Badge variant="outline" className={cn('text-[10px] h-4 capitalize', PRIORITY_BADGE[priority])}>
      {priority}
    </Badge>
  )
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2 min-w-24">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full" style={{ width: `${value}%` }} />
      </div>
      <span className="text-[10px] text-muted-foreground tabular-nums w-8">{value}%</span>
    </div>
  )
}

type BulkBarProps = {
  count: number
  onRun: () => void
  onPause: () => void
  onClear: () => void
}

function BulkBar({ count, onRun, onPause, onClear }: BulkBarProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/8 border border-primary/20">
      <span className="text-sm font-medium text-primary">{count} selected</span>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={onRun}>
          <Play className="h-3.5 w-3.5 mr-1.5" />Run now
        </Button>
        <Button size="sm" variant="outline" onClick={onPause}>
          <Pause className="h-3.5 w-3.5 mr-1.5" />Pause
        </Button>
        <Button size="sm" variant="outline" onClick={() => toast.info('Reassign dialog — coming in Phase 7')}>
          <UserCheck className="h-3.5 w-3.5 mr-1.5" />Reassign
        </Button>
      </div>
      <Button size="sm" variant="ghost" className="ml-auto" onClick={onClear}>Clear</Button>
    </div>
  )
}

// ─── Row action menu ─────────────────────────────────────────────────────────

function RowMenu({ task, onDelete }: { task: Task; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild onClick={e => e.stopPropagation()}>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={() => toast.success(`"${task.name}" queued`)}>
          <Play className="mr-2 h-4 w-4" />Run now
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.success(`"${task.name}" paused`)}>
          <Pause className="mr-2 h-4 w-4" />Pause
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.info('Edit task — coming in Phase 7')}>
          Edit task
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={onDelete}>
          <Trash2 className="mr-2 h-4 w-4" />Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ─── Individual tab tables ────────────────────────────────────────────────────

function ActiveTab({ selected, onToggle, onToggleAll }: {
  selected: Set<string>
  onToggle: (id: string) => void
  onToggleAll: (ids: string[], checked: boolean) => void
}) {
  const rows = activeTasks(ALL_TASKS)
  const allChecked = rows.length > 0 && rows.every(t => selected.has(t.id))
  const [del, setDel] = useState<string | null>(null)

  return (
    <>
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox checked={allChecked} onCheckedChange={v => onToggleAll(rows.map(r => r.id), !!v)} />
              </TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Started</TableHead>
              <TableHead className="w-10 pr-4" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={8} className="text-center py-12 text-sm text-muted-foreground">No active tasks right now.</TableCell></TableRow>
            ) : rows.map(task => (
              <TableRow key={task.id} className="h-12 hover:bg-muted/30">
                <TableCell className="pl-4" onClick={e => e.stopPropagation()}>
                  <Checkbox checked={selected.has(task.id)} onCheckedChange={() => onToggle(task.id)} />
                </TableCell>
                <TableCell>
                  <p className="text-sm font-medium truncate max-w-56">{task.name}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{task.type.replace('_',' ')}</p>
                </TableCell>
                <TableCell><AgentCell agentId={task.agentId} /></TableCell>
                <TableCell><PriorityBadge priority={task.priority} /></TableCell>
                <TableCell>
                  {task.progress !== undefined
                    ? <ProgressBar value={task.progress} />
                    : <span className="text-xs text-muted-foreground">—</span>
                  }
                </TableCell>
                <TableCell><StatusBadge status={task.status} /></TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.lastRunAt ? relativeTime(task.lastRunAt) : '—'}
                </TableCell>
                <TableCell className="pr-4"><RowMenu task={task} onDelete={() => setDel(task.id)} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <DeleteConfirm taskId={del} onClose={() => setDel(null)} />
    </>
  )
}

function ScheduledTab({ selected, onToggle, onToggleAll }: {
  selected: Set<string>; onToggle: (id: string) => void; onToggleAll: (ids: string[], v: boolean) => void
}) {
  const rows = scheduledTasks(ALL_TASKS)
  const allChecked = rows.length > 0 && rows.every(t => selected.has(t.id))
  const [del, setDel] = useState<string | null>(null)

  return (
    <>
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox checked={allChecked} onCheckedChange={v => onToggleAll(rows.map(r => r.id), !!v)} />
              </TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Scheduled For</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10 pr-4" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-12 text-sm text-muted-foreground">No scheduled tasks.</TableCell></TableRow>
            ) : rows.map(task => (
              <TableRow key={task.id} className="h-12 hover:bg-muted/30">
                <TableCell className="pl-4" onClick={e => e.stopPropagation()}>
                  <Checkbox checked={selected.has(task.id)} onCheckedChange={() => onToggle(task.id)} />
                </TableCell>
                <TableCell>
                  <p className="text-sm font-medium truncate max-w-56">{task.name}</p>
                </TableCell>
                <TableCell><AgentCell agentId={task.agentId} /></TableCell>
                <TableCell><PriorityBadge priority={task.priority} /></TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.nextRunAt ? shortDateTime(task.nextRunAt) : '—'}
                </TableCell>
                <TableCell><StatusBadge status={task.status} /></TableCell>
                <TableCell className="pr-4"><RowMenu task={task} onDelete={() => setDel(task.id)} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <DeleteConfirm taskId={del} onClose={() => setDel(null)} />
    </>
  )
}

function RecurringTab({ selected, onToggle, onToggleAll }: {
  selected: Set<string>; onToggle: (id: string) => void; onToggleAll: (ids: string[], v: boolean) => void
}) {
  const rows = recurringTasks(ALL_TASKS)
  const allChecked = rows.length > 0 && rows.every(t => selected.has(t.id))
  const [del, setDel] = useState<string | null>(null)

  return (
    <>
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox checked={allChecked} onCheckedChange={v => onToggleAll(rows.map(r => r.id), !!v)} />
              </TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Last Run</TableHead>
              <TableHead>Next Run</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10 pr-4" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={8} className="text-center py-12 text-sm text-muted-foreground">No recurring tasks.</TableCell></TableRow>
            ) : rows.map(task => (
              <TableRow key={task.id} className="h-12 hover:bg-muted/30">
                <TableCell className="pl-4" onClick={e => e.stopPropagation()}>
                  <Checkbox checked={selected.has(task.id)} onCheckedChange={() => onToggle(task.id)} />
                </TableCell>
                <TableCell>
                  <p className="text-sm font-medium truncate max-w-52">{task.name}</p>
                </TableCell>
                <TableCell><AgentCell agentId={task.agentId} /></TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">
                  {task.schedule ? describeCron(task.schedule) : '—'}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.lastRunAt ? relativeTime(task.lastRunAt) : '—'}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.nextRunAt ? shortDateTime(task.nextRunAt) : '—'}
                </TableCell>
                <TableCell><StatusBadge status={task.status} /></TableCell>
                <TableCell className="pr-4"><RowMenu task={task} onDelete={() => setDel(task.id)} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <DeleteConfirm taskId={del} onClose={() => setDel(null)} />
    </>
  )
}

function CompletedTab({ selected, onToggle, onToggleAll }: {
  selected: Set<string>; onToggle: (id: string) => void; onToggleAll: (ids: string[], v: boolean) => void
}) {
  const rows = completedTasks(ALL_TASKS)
  const allChecked = rows.length > 0 && rows.every(t => selected.has(t.id))
  const [del, setDel] = useState<string | null>(null)

  return (
    <>
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox checked={allChecked} onCheckedChange={v => onToggleAll(rows.map(r => r.id), !!v)} />
              </TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Last Run</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead className="w-10 pr-4" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={8} className="text-center py-12 text-sm text-muted-foreground">No completed tasks.</TableCell></TableRow>
            ) : rows.map(task => (
              <TableRow key={task.id} className="h-12 hover:bg-muted/30">
                <TableCell className="pl-4" onClick={e => e.stopPropagation()}>
                  <Checkbox checked={selected.has(task.id)} onCheckedChange={() => onToggle(task.id)} />
                </TableCell>
                <TableCell>
                  <p className="text-sm font-medium truncate max-w-56">{task.name}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{task.type.replace('_',' ')}</p>
                </TableCell>
                <TableCell><AgentCell agentId={task.agentId} /></TableCell>
                <TableCell><PriorityBadge priority={task.priority} /></TableCell>
                <TableCell><StatusBadge status={task.status} /></TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {task.lastRunAt ? shortDateTime(task.lastRunAt) : '—'}
                </TableCell>
                <TableCell className="text-xs tabular-nums">
                  {task.durationSec ? duration(task.durationSec) : '—'}
                </TableCell>
                <TableCell className="pr-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={e => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem onClick={() => toast.success(`"${task.name}" queued`)}>
                        <RefreshCw className="mr-2 h-4 w-4" />Run again
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive" onClick={() => setDel(task.id)}>
                        <Trash2 className="mr-2 h-4 w-4" />Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <DeleteConfirm taskId={del} onClose={() => setDel(null)} />
    </>
  )
}

// ─── Delete confirmation dialog ───────────────────────────────────────────────

function DeleteConfirm({ taskId, onClose }: { taskId: string | null; onClose: () => void }) {
  const task = ALL_TASKS.find(t => t.id === taskId)
  return (
    <Dialog open={!!taskId} onOpenChange={v => !v && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Delete task?</DialogTitle>
          <DialogDescription>
            &ldquo;{task?.name}&rdquo; will be permanently deleted. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={() => { toast.success('Task deleted'); onClose() }}>Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ─── Page root ────────────────────────────────────────────────────────────────

export function TasksPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [newTaskOpen, setNewTaskOpen] = useState(false)

  const toggle = (id: string) => setSelected(prev => {
    const next = new Set(prev)
    if (next.has(id)) next.delete(id); else next.add(id)
    return next
  })

  const toggleAll = (ids: string[], checked: boolean) => setSelected(prev => {
    const next = new Set(prev)
    ids.forEach(id => checked ? next.add(id) : next.delete(id))
    return next
  })

  const clearSelection = () => setSelected(new Set())

  const tabProps = { selected, onToggle: toggle, onToggleAll: toggleAll }

  const counts = {
    active:    activeTasks(ALL_TASKS).length,
    scheduled: scheduledTasks(ALL_TASKS).length,
    recurring: recurringTasks(ALL_TASKS).length,
    completed: completedTasks(ALL_TASKS).length,
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Schedule and monitor agent work.</p>
        </div>
        <Button size="sm" onClick={() => setNewTaskOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />New Task
        </Button>
      </div>

      <Tabs defaultValue="active">
        <div className="flex items-center justify-between">
          <TabsList className="w-auto">
            {(['active','scheduled','recurring','completed'] as const).map(tab => (
              <TabsTrigger key={tab} value={tab} className="capitalize gap-1.5">
                {tab}
                <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-muted text-[10px] text-muted-foreground font-medium">
                  {counts[tab]}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {selected.size > 0 && (
          <BulkBar
            count={selected.size}
            onRun={() => { toast.success(`${selected.size} tasks queued`); clearSelection() }}
            onPause={() => { toast.success(`${selected.size} tasks paused`); clearSelection() }}
            onClear={clearSelection}
          />
        )}

        <TabsContent value="active"    className="mt-4"><ActiveTab    {...tabProps} /></TabsContent>
        <TabsContent value="scheduled" className="mt-4"><ScheduledTab {...tabProps} /></TabsContent>
        <TabsContent value="recurring" className="mt-4"><RecurringTab {...tabProps} /></TabsContent>
        <TabsContent value="completed" className="mt-4"><CompletedTab {...tabProps} /></TabsContent>
      </Tabs>

      <NewTaskDialog open={newTaskOpen} onOpenChange={setNewTaskOpen} />
    </div>
  )
}
