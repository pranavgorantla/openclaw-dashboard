'use client'

import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { agents, integrations } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const CRON_PRESETS = [
  { label: 'Every day at 8 AM',    value: '0 8 * * *' },
  { label: 'Every weekday at 9 AM',value: '0 9 * * 1-5' },
  { label: 'Every Monday at 9 AM', value: '0 9 * * 1' },
  { label: 'First of every month', value: '0 9 1 * *' },
  { label: 'Every hour',           value: '0 * * * *' },
  { label: 'Custom cron…',         value: 'custom' },
]

const PRIORITIES = ['low','normal','high','urgent'] as const

type Param = { key: string; value: string }

type ScheduleType = 'on_demand' | 'one_off' | 'recurring'

type Form = {
  name: string
  description: string
  agentId: string
  priority: string
  scheduleType: ScheduleType
  cronPreset: string
  customCron: string
  scheduledAt: string
  params: Param[]
  notifyEmail: boolean
  notifyInApp: boolean
}

const INITIAL: Form = {
  name: '', description: '', agentId: '', priority: 'normal',
  scheduleType: 'on_demand', cronPreset: '0 9 * * 1-5', customCron: '',
  scheduledAt: '', params: [], notifyEmail: false, notifyInApp: true,
}

export function NewTaskDialog({ open, onOpenChange }: {
  open: boolean; onOpenChange: (v: boolean) => void
}) {
  const [form, setForm] = useState<Form>(INITIAL)
  const up = (patch: Partial<Form>) => setForm(f => ({ ...f, ...patch }))

  const selectedAgent = agents.find(a => a.id === form.agentId)
  const suggestedIntegrations = selectedAgent
    ? integrations.filter(i => selectedAgent.integrationIds.includes(i.id))
    : []

  const addParam = () => up({ params: [...form.params, { key: '', value: '' }] })
  const updateParam = (i: number, field: 'key' | 'value', val: string) => {
    const p = [...form.params]; p[i] = { ...p[i], [field]: val }
    up({ params: p })
  }
  const removeParam = (i: number) => up({ params: form.params.filter((_, idx) => idx !== i) })

  const handleCreate = () => {
    if (!form.name.trim()) { toast.error('Task name is required'); return }
    toast.success(`Task created`, { description: form.name })
    onOpenChange(false)
    setTimeout(() => setForm(INITIAL), 300)
  }

  return (
    <Dialog open={open} onOpenChange={v => { onOpenChange(v); if (!v) setTimeout(() => setForm(INITIAL), 300) }}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Task</DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-1">
          {/* Basic info */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Task name *</Label>
              <Input
                placeholder="e.g. Q3 Competitor Research, Daily Inbox Triage…"
                value={form.name}
                onChange={e => up({ name: e.target.value })}
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea
                placeholder="What should the agent do? Include context, constraints, and expected output…"
                value={form.description}
                onChange={e => up({ description: e.target.value })}
                className="h-20 resize-none text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <div className="flex gap-2">
                {PRIORITIES.map(p => (
                  <button
                    key={p}
                    onClick={() => up({ priority: p })}
                    className={cn(
                      'flex-1 rounded-md border py-1.5 text-xs font-medium capitalize transition-colors',
                      form.priority === p
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/40 text-muted-foreground'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          {/* Agent */}
          <div className="space-y-1.5">
            <Label>Assign to agent</Label>
            <Select value={form.agentId} onValueChange={v => up({ agentId: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Select an agent…">
                  {selectedAgent && (
                    <div className="flex items-center gap-2">
                      <AgentAvatar name={selectedAgent.name} size="sm" />
                      <span>{selectedAgent.name}</span>
                      <span className="text-muted-foreground text-xs">— {selectedAgent.role}</span>
                    </div>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {agents.map(a => (
                  <SelectItem key={a.id} value={a.id}>
                    <div className="flex items-center gap-2">
                      <AgentAvatar name={a.name} size="sm" />
                      <span>{a.name}</span>
                      <span className="text-muted-foreground text-xs">— {a.role}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {suggestedIntegrations.length > 0 && (
              <div className="flex gap-1.5 flex-wrap pt-1">
                <span className="text-[10px] text-muted-foreground self-center">Auto-suggested:</span>
                {suggestedIntegrations.map(i => (
                  <Badge key={i.id} variant="outline" className="text-[10px] h-4 gap-1">
                    <span className="h-2 w-2 rounded-sm inline-block" style={{ backgroundColor: i.logoColor }} />
                    {i.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* Schedule */}
          <div className="space-y-3">
            <Label>Schedule</Label>
            <div className="grid grid-cols-3 gap-2">
              {(['on_demand','one_off','recurring'] as ScheduleType[]).map(t => (
                <button
                  key={t}
                  onClick={() => up({ scheduleType: t })}
                  className={cn(
                    'rounded-md border py-2 text-xs font-medium transition-colors',
                    form.scheduleType === t
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/40 text-muted-foreground'
                  )}
                >
                  {t === 'on_demand' ? 'On demand' : t === 'one_off' ? 'One-off' : 'Recurring'}
                </button>
              ))}
            </div>

            {form.scheduleType === 'one_off' && (
              <div className="space-y-1.5">
                <Label>Scheduled for</Label>
                <Input type="datetime-local" value={form.scheduledAt} onChange={e => up({ scheduledAt: e.target.value })} />
              </div>
            )}

            {form.scheduleType === 'recurring' && (
              <div className="space-y-2">
                <Select value={form.cronPreset} onValueChange={v => up({ cronPreset: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CRON_PRESETS.map(p => (
                      <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.cronPreset === 'custom' && (
                  <Input
                    placeholder="cron expression, e.g. 0 9 * * 1-5"
                    value={form.customCron}
                    onChange={e => up({ customCron: e.target.value })}
                    className="font-mono text-sm"
                  />
                )}
              </div>
            )}
          </div>

          <Separator />

          {/* Parameters */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Input parameters</Label>
              <Button variant="ghost" size="sm" onClick={addParam} className="h-7 text-xs">
                <Plus className="h-3 w-3 mr-1" />Add
              </Button>
            </div>
            {form.params.length === 0 ? (
              <p className="text-xs text-muted-foreground">No parameters. Add key-value pairs to pass context to the agent.</p>
            ) : (
              <div className="space-y-1.5">
                {form.params.map((p, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder="key"
                      value={p.key}
                      onChange={e => updateParam(i, 'key', e.target.value)}
                      className="h-8 text-sm font-mono"
                    />
                    <Input
                      placeholder="value"
                      value={p.value}
                      onChange={e => updateParam(i, 'value', e.target.value)}
                      className="h-8 text-sm"
                    />
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => removeParam(i)}>
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* Notifications */}
          <div className="space-y-3">
            <Label>Notifications</Label>
            <div className="space-y-2.5">
              {([
                { key: 'notifyEmail', label: 'Email', sub: 'Send email on completion or failure' },
                { key: 'notifyInApp', label: 'In-app',  sub: 'Show notification in the dashboard' },
              ] as const).map(({ key, label, sub }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-[10px] text-muted-foreground">{sub}</p>
                  </div>
                  <Switch
                    checked={form[key]}
                    onCheckedChange={v => up({ [key]: v })}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleCreate}>Create task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
