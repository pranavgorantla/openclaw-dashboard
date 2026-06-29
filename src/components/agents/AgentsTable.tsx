'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Search, MoreHorizontal, Eye, Pause, Play, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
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
import { NewAgentDialog } from './NewAgentDialog'
import { agents as ALL_AGENTS } from '@/lib/mock-data'
import { relativeTime } from '@/lib/formatters'

const MODEL_SHORT: Record<string, string> = {
  'claude-sonnet-4-6': 'Sonnet 4.6',
  'claude-opus-4-8':   'Opus 4.8',
  'claude-haiku-4-5':  'Haiku 4.5',
  'gpt-5':             'GPT-5',
  'gemini-2.5-pro':    'Gemini 2.5 Pro',
}

export function AgentsTable() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modelFilter, setModelFilter] = useState('all')
  const [newAgentOpen, setNewAgentOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const filtered = ALL_AGENTS.filter(a => {
    const q = search.toLowerCase()
    const matchSearch = !q || a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)
    const matchStatus = statusFilter === 'all' || a.status === statusFilter
    const matchModel  = modelFilter  === 'all' || a.model  === modelFilter
    return matchSearch && matchStatus && matchModel
  })

  const uniqueModels = [...new Set(ALL_AGENTS.map(a => a.model))]

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search agents…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 h-9 w-56"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36 h-9"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="idle">Idle</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="error">Error</SelectItem>
          </SelectContent>
        </Select>
        <Select value={modelFilter} onValueChange={setModelFilter}>
          <SelectTrigger className="w-40 h-9"><SelectValue placeholder="Model" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All models</SelectItem>
            {uniqueModels.map(m => (
              <SelectItem key={m} value={m}>{MODEL_SHORT[m] ?? m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto">
          <Button size="sm" onClick={() => setNewAgentOpen(true)}>
            <Plus className="h-4 w-4 mr-1.5" />New Agent
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5 w-52">Agent</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Model</TableHead>
              <TableHead className="text-right">Tasks</TableHead>
              <TableHead className="text-right">Success</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead className="w-10 pr-5" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-16 text-muted-foreground text-sm">
                  No agents match your filters.
                </TableCell>
              </TableRow>
            ) : filtered.map(agent => (
              <TableRow
                key={agent.id}
                className="cursor-pointer h-12 hover:bg-muted/30 transition-colors"
                onClick={() => router.push(`/agents/${agent.id}`)}
              >
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5">
                    <AgentAvatar name={agent.name} size="sm" />
                    <span className="text-sm font-medium">{agent.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{agent.role}</TableCell>
                <TableCell><StatusBadge status={agent.status} /></TableCell>
                <TableCell className="text-sm text-muted-foreground">{MODEL_SHORT[agent.model] ?? agent.model}</TableCell>
                <TableCell className="text-right text-sm tabular-nums font-medium">{agent.stats.tasksCompleted.toLocaleString()}</TableCell>
                <TableCell className="text-right text-sm tabular-nums">{agent.stats.successRate}%</TableCell>
                <TableCell className="text-sm text-muted-foreground">{relativeTime(agent.lastActiveAt)}</TableCell>
                <TableCell className="pr-5" onClick={e => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                      <DropdownMenuItem onClick={() => router.push(`/agents/${agent.id}`)}>
                        <Eye className="mr-2 h-4 w-4" />View details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.success(`${agent.name} ${agent.status === 'paused' ? 'resumed' : 'paused'}`)}>
                        {agent.status === 'paused'
                          ? <><Play className="mr-2 h-4 w-4" />Resume agent</>
                          : <><Pause className="mr-2 h-4 w-4" />Pause agent</>
                        }
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive" onClick={() => setDeleteTarget(agent.id)}>
                        <Trash2 className="mr-2 h-4 w-4" />Delete agent
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} of {ALL_AGENTS.length} agents</p>

      <NewAgentDialog open={newAgentOpen} onOpenChange={setNewAgentOpen} />

      {/* Delete confirmation */}
      <Dialog open={!!deleteTarget} onOpenChange={v => !v && setDeleteTarget(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete agent?</DialogTitle>
            <DialogDescription>
              This will permanently delete {ALL_AGENTS.find(a => a.id === deleteTarget)?.name} and all associated task history. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => {
              toast.success(`Agent deleted`)
              setDeleteTarget(null)
            }}>Delete agent</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
