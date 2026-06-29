'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { integrations } from '@/lib/mock-data'
import type { Agent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function IntegrationsTab({ agent }: { agent: Agent }) {
  const [enabled, setEnabled] = useState<Set<string>>(new Set(agent.integrationIds))

  const connected = integrations.filter(i => i.status === 'connected')
  const agentConnected = connected.filter(i => enabled.has(i.id))
  const available = connected.filter(i => !enabled.has(i.id))

  const toggle = (id: string, name: string, on: boolean) => {
    setEnabled(prev => {
      const next = new Set(prev)
      if (on) { next.add(id); toast.success(`${name} enabled for ${agent.name}`) }
      else     { next.delete(id); toast.success(`${name} disabled for ${agent.name}`) }
      return next
    })
  }

  const Row = ({ int }: { int: typeof connected[0] }) => {
    const on = enabled.has(int.id)
    return (
      <div className="flex items-center gap-3 py-3">
        <div
          className="h-8 w-8 rounded-md flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ backgroundColor: int.logoColor }}
        >
          {int.logoLetter}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium">{int.name}</p>
            <Badge variant="outline" className="text-[10px] h-4">{int.category}</Badge>
          </div>
          <p className="text-[10px] text-muted-foreground">{int.description}</p>
        </div>
        <Switch
          checked={on}
          onCheckedChange={v => toggle(int.id, int.name, v)}
        />
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card divide-y divide-border overflow-hidden">
      {agentConnected.length > 0 && (
        <div className="px-5">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-3">Enabled ({agentConnected.length})</p>
          <div className="divide-y divide-border">
            {agentConnected.map(i => <Row key={i.id} int={i} />)}
          </div>
        </div>
      )}

      {available.length > 0 && (
        <div className="px-5">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium py-3">Available ({available.length})</p>
          <div className="divide-y divide-border">
            {available.map(i => <Row key={i.id} int={i} />)}
          </div>
        </div>
      )}
    </div>
  )
}
