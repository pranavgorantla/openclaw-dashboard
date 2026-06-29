'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import type { Agent } from '@/lib/mock-data'

const MODELS = [
  { id: 'claude-opus-4-8',   label: 'Claude Opus 4.8' },
  { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6' },
  { id: 'claude-haiku-4-5',  label: 'Claude Haiku 4.5' },
  { id: 'gpt-5',             label: 'GPT-5' },
  { id: 'gemini-2.5-pro',    label: 'Gemini 2.5 Pro' },
]

export function SettingsTab({ agent }: { agent: Agent }) {
  const [form, setForm] = useState({
    name: agent.name,
    role: agent.role,
    systemPrompt: agent.systemPrompt,
    model: agent.model,
    temperature: '0.7',
    maxTokens: '4096',
  })

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-lg border border-border bg-card p-5 space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="s-name">Agent name</Label>
          <Input id="s-name" value={form.name} onChange={e => update('name', e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="s-role">Role title</Label>
          <Input id="s-role" value={form.role} onChange={e => update('role', e.target.value)} />
        </div>
        <Separator />
        <div className="space-y-1.5">
          <Label htmlFor="s-prompt">System prompt</Label>
          <Textarea
            id="s-prompt"
            value={form.systemPrompt}
            onChange={e => update('systemPrompt', e.target.value)}
            className="h-40 resize-none text-sm font-mono"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 space-y-5">
        <h3 className="text-sm font-semibold">Model & Parameters</h3>
        <div className="space-y-1.5">
          <Label htmlFor="s-model">Model</Label>
          <Select value={form.model} onValueChange={v => update('model', v)}>
            <SelectTrigger id="s-model"><SelectValue /></SelectTrigger>
            <SelectContent>
              {MODELS.map(m => <SelectItem key={m.id} value={m.id}>{m.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="s-temp">Temperature</Label>
            <Input
              id="s-temp"
              type="number"
              min="0" max="2" step="0.1"
              value={form.temperature}
              onChange={e => update('temperature', e.target.value)}
            />
            <p className="text-[10px] text-muted-foreground">0 = deterministic, 2 = creative</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s-tokens">Max tokens</Label>
            <Input
              id="s-tokens"
              type="number"
              min="256" max="128000" step="256"
              value={form.maxTokens}
              onChange={e => update('maxTokens', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button onClick={() => toast.success('Settings saved')}>Save changes</Button>
        <Button variant="outline" onClick={() => setForm({
          name: agent.name, role: agent.role, systemPrompt: agent.systemPrompt,
          model: agent.model, temperature: '0.7', maxTokens: '4096',
        })}>Reset</Button>
      </div>
    </div>
  )
}
