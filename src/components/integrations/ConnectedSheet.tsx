'use client'

import { useState, useEffect } from 'react'
import { Check, AlertTriangle, Unplug } from 'lucide-react'
import { toast } from 'sonner'
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter,
} from '@/components/ui/dialog'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { agents } from '@/lib/mock-data'
import { relativeTime, shortDate, number } from '@/lib/formatters'
import type { Integration } from '@/lib/mock-data'

function IntegrationLogo({ integration, size = 48 }: { integration: Integration; size?: number }) {
  const bg = integration.logoColor === '#000000' ? '#18181b' : integration.logoColor
  return (
    <div
      className="rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0"
      style={{ backgroundColor: bg, width: size, height: size, fontSize: size * 0.38 }}
    >
      {integration.logoLetter}
    </div>
  )
}

export function ConnectedSheet({ integration, open, onOpenChange }: {
  integration: Integration | null
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [enabledAgents, setEnabledAgents] = useState<Set<string>>(new Set())
  const [disconnectOpen, setDisconnectOpen] = useState(false)

  // Sync agent toggles when the integration changes (sheet re-opens with different integration)
  useEffect(() => {
    setEnabledAgents(new Set(integration?.agentIds ?? []))
  }, [integration])

  const agentSet = integration ? new Set(integration.agentIds) : new Set<string>()
  const toggleAgent = (agentId: string) => {
    setEnabledAgents(prev => {
      const next = new Set(prev)
      if (next.has(agentId)) {
        next.delete(agentId)
        toast.info(`${agents.find(a => a.id === agentId)?.name} access revoked`)
      } else {
        next.add(agentId)
        toast.success(`${agents.find(a => a.id === agentId)?.name} access granted`)
      }
      return next
    })
  }

  if (!integration) return null

  const agentsUsingThis = agents.filter(a => agentSet.has(a.id))
  const agentsNotUsing  = agents.filter(a => !agentSet.has(a.id))

  const avgPerDay = integration.callsThisMonth > 0
    ? Math.round(integration.callsThisMonth / 28)
    : 0

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-[420px] sm:max-w-[420px] overflow-y-auto flex flex-col gap-0 p-0">
          {/* Header */}
          <SheetHeader className="p-6 pb-4 border-b border-border">
            <div className="flex items-start gap-4">
              <IntegrationLogo integration={integration} size={52} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <SheetTitle className="text-base">{integration.name}</SheetTitle>
                  <Badge variant="outline" className="text-[10px] h-4 border-green-300 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1" />
                    Connected
                  </Badge>
                </div>
                <SheetDescription className="text-xs mt-0.5">{integration.category}</SheetDescription>
                {integration.accountIdentifier && (
                  <p className="text-xs text-muted-foreground mt-1 truncate font-mono">
                    {integration.accountIdentifier}
                  </p>
                )}
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto">
            {/* Stats */}
            <div className="p-6 pb-4 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Calls this month', value: number(integration.callsThisMonth) },
                  { label: 'Daily avg',         value: number(avgPerDay) },
                  { label: 'Scope',             value: integration.scope === 'read_write' ? 'Read / Write' : 'Read only' },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-lg border border-border p-3 text-center">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-semibold mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="flex justify-between">
                  <span>Connected since</span>
                  <span className="text-foreground">{integration.connectedAt ? shortDate(integration.connectedAt) : '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last used</span>
                  <span className="text-foreground">{integration.lastCallAt ? relativeTime(integration.lastCallAt) : '—'}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Agent access */}
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm font-medium">Agent access</p>
                <p className="text-xs text-muted-foreground mt-0.5">Control which agents can use this integration.</p>
              </div>

              {agentsUsingThis.length > 0 && (
                <div className="space-y-1">
                  {agentsUsingThis.map(agent => (
                    <div key={agent.id} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/40 transition-colors">
                      <AgentAvatar name={agent.name} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{agent.name}</p>
                        <p className="text-[10px] text-muted-foreground">{agent.role}</p>
                      </div>
                      <Switch
                        checked={enabledAgents.has(agent.id)}
                        onCheckedChange={() => toggleAgent(agent.id)}
                        className="scale-90"
                      />
                    </div>
                  ))}
                </div>
              )}

              {agentsNotUsing.length > 0 && (
                <>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Other agents</p>
                  <div className="space-y-1">
                    {agentsNotUsing.map(agent => (
                      <div key={agent.id} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/40 transition-colors">
                        <AgentAvatar name={agent.name} size="sm" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-muted-foreground font-medium">{agent.name}</p>
                          <p className="text-[10px] text-muted-foreground">{agent.role}</p>
                        </div>
                        <Switch
                          checked={enabledAgents.has(agent.id)}
                          onCheckedChange={() => toggleAgent(agent.id)}
                          className="scale-90"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <Separator />

            {/* Danger zone */}
            <div className="p-6">
              <p className="text-sm font-medium text-destructive mb-3">Danger zone</p>
              <div className="rounded-lg border border-destructive/30 p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Disconnect {integration.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      All agents will immediately lose access. Running tasks using this integration will fail.
                    </p>
                  </div>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full"
                  onClick={() => setDisconnectOpen(true)}
                >
                  <Unplug className="h-3.5 w-3.5 mr-1.5" />
                  Disconnect {integration.name}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Disconnect confirm */}
      <Dialog open={disconnectOpen} onOpenChange={setDisconnectOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Disconnect {integration.name}?</DialogTitle>
            <DialogDescription>
              This will immediately revoke access for all {agentsUsingThis.length} agent{agentsUsingThis.length !== 1 ? 's' : ''} using this integration. Any running tasks that depend on it will fail.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDisconnectOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => {
              toast.error(`${integration.name} disconnected`)
              setDisconnectOpen(false)
              onOpenChange(false)
            }}>
              Disconnect
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
