'use client'

import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { integrations } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const MODELS = [
  { id: 'claude-opus-4-8',  label: 'Claude Opus 4.8',  provider: 'Anthropic', note: 'Most capable, best for complex reasoning' },
  { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6', provider: 'Anthropic', note: 'Best balance of speed and capability' },
  { id: 'gpt-5',            label: 'GPT-5',             provider: 'OpenAI',    note: 'Strong general-purpose performance' },
  { id: 'gemini-2.5-pro',   label: 'Gemini 2.5 Pro',   provider: 'Google',    note: 'Excellent at multimodal and data tasks' },
]

const AVATAR_COLORS = ['#2563eb','#10b981','#8b5cf6','#f59e0b','#ef4444','#06b6d4','#ec4899','#14b8a6']

type FormData = {
  name: string
  avatarColor: string
  role: string
  systemPrompt: string
  model: string
  integrationIds: string[]
}

const INITIAL: FormData = {
  name: '',
  avatarColor: AVATAR_COLORS[0],
  role: '',
  systemPrompt: '',
  model: 'claude-sonnet-4-6',
  integrationIds: [],
}

const STEP_LABELS = ['Identity', 'Role & Prompt', 'Model', 'Integrations']

const connectedIntegrations = integrations.filter(i => i.status === 'connected')

export function NewAgentDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(INITIAL)

  const update = (patch: Partial<FormData>) => setForm(f => ({ ...f, ...patch }))

  const canAdvance = () => {
    if (step === 1) return form.name.trim().length > 0
    if (step === 2) return form.role.trim().length > 0 && form.systemPrompt.trim().length > 0
    return true
  }

  const handleClose = () => {
    onOpenChange(false)
    setTimeout(() => { setStep(1); setForm(INITIAL) }, 300)
  }

  const handleCreate = () => {
    toast.success(`Agent "${form.name}" created`, {
      description: `${form.role} · ${MODELS.find(m => m.id === form.model)?.label}`
    })
    handleClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>New Agent</DialogTitle>
        </DialogHeader>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-2">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1
            const done = step > n
            const active = step === n
            return (
              <div key={n} className="flex items-center flex-1 last:flex-none">
                <div className="flex items-center gap-1.5">
                  <span className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold',
                    done  ? 'bg-primary text-primary-foreground' :
                    active ? 'bg-primary text-primary-foreground' :
                             'bg-muted text-muted-foreground'
                  )}>
                    {done ? <Check className="h-3 w-3" /> : n}
                  </span>
                  <span className={cn('text-xs', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>
                    {label}
                  </span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <div className="flex-1 mx-2 h-px bg-border" />
                )}
              </div>
            )
          })}
        </div>

        <Separator />

        {/* Step content */}
        <div className="py-2 space-y-4 min-h-52">
          {step === 1 && (
            <>
              <div className="flex items-center gap-4">
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0"
                  style={{ backgroundColor: form.avatarColor }}
                >
                  {form.name.charAt(0).toUpperCase() || '?'}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {AVATAR_COLORS.map(c => (
                    <button
                      key={c}
                      className={cn('h-6 w-6 rounded-full border-2 transition-transform',
                        form.avatarColor === c ? 'border-foreground scale-110' : 'border-transparent'
                      )}
                      style={{ backgroundColor: c }}
                      onClick={() => update({ avatarColor: c })}
                    />
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="agent-name">Agent name</Label>
                <Input
                  id="agent-name"
                  placeholder="e.g. Nova, Aria, Max…"
                  value={form.name}
                  onChange={e => update({ name: e.target.value })}
                  autoFocus
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="agent-role">Role title</Label>
                <Input
                  id="agent-role"
                  placeholder="e.g. Research Analyst, Inbox Triager…"
                  value={form.role}
                  onChange={e => update({ role: e.target.value })}
                  autoFocus
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="agent-prompt">System prompt</Label>
                <Textarea
                  id="agent-prompt"
                  placeholder="Describe what this agent does, what tone to use, what to never do…"
                  value={form.systemPrompt}
                  onChange={e => update({ systemPrompt: e.target.value })}
                  className="h-32 resize-none text-sm"
                />
              </div>
            </>
          )}

          {step === 3 && (
            <div className="space-y-2">
              {MODELS.map(m => (
                <button
                  key={m.id}
                  onClick={() => update({ model: m.id })}
                  className={cn(
                    'w-full text-left rounded-lg border p-3.5 transition-colors',
                    form.model === m.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50 hover:bg-muted/40'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{m.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{m.note}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] h-4">{m.provider}</Badge>
                      {form.model === m.id && <Check className="h-4 w-4 text-primary" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Grant this agent access to connected integrations.</p>
              {connectedIntegrations.map(int => (
                <label
                  key={int.id}
                  className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/30 transition-colors"
                >
                  <input
                    type="checkbox"
                    className="accent-primary"
                    checked={form.integrationIds.includes(int.id)}
                    onChange={e => {
                      const ids = e.target.checked
                        ? [...form.integrationIds, int.id]
                        : form.integrationIds.filter(id => id !== int.id)
                      update({ integrationIds: ids })
                    }}
                  />
                  <div
                    className="h-7 w-7 rounded-md flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: int.logoColor }}
                  >
                    {int.logoLetter}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{int.name}</p>
                    <p className="text-[10px] text-muted-foreground">{int.category}</p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(s => s - 1)}>Back</Button>
          )}
          {step < 4 ? (
            <Button onClick={() => setStep(s => s + 1)} disabled={!canAdvance()}>
              Continue <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleCreate}>Create agent</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
