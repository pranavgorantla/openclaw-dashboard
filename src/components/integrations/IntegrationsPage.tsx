'use client'

import { useState } from 'react'
import { Search, CheckCircle2, Zap, Clock } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { integrations as ALL, agents } from '@/lib/mock-data'
import { relativeTime, number } from '@/lib/formatters'
import { ConnectedSheet } from './ConnectedSheet'
import { ConnectDialog } from './ConnectDialog'
import type { Integration } from '@/lib/mock-data'

// ─── Shared logo ──────────────────────────────────────────────────────────────

function IntegrationLogo({ integration, size = 44 }: { integration: Integration; size?: number }) {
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

// ─── Connected card ───────────────────────────────────────────────────────────

function ConnectedCard({ integration, onClick }: { integration: Integration; onClick: () => void }) {
  const agentCount = integration.agentIds.length
  const usingAgents = agents.filter(a => integration.agentIds.includes(a.id))

  return (
    <button
      onClick={onClick}
      className="group text-left rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-sm transition-all p-5 space-y-4 w-full"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <IntegrationLogo integration={integration} />
          <div>
            <p className="text-sm font-semibold leading-tight">{integration.name}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{integration.category}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-[10px] h-4 shrink-0 border-green-300 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1 animate-pulse" />
          Connected
        </Badge>
      </div>

      <p className="text-xs text-muted-foreground line-clamp-2">{integration.description}</p>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Zap className="h-3 w-3" />
          <span>{number(integration.callsThisMonth)} calls</span>
        </div>
        <div className="flex -space-x-1.5">
          {usingAgents.slice(0, 4).map(a => (
            <div
              key={a.id}
              title={a.name}
              className="h-5 w-5 rounded-full bg-zinc-300 dark:bg-zinc-600 border-2 border-card flex items-center justify-center text-[8px] font-bold text-zinc-700 dark:text-zinc-200"
            >
              {a.name[0]}
            </div>
          ))}
          {agentCount > 4 && (
            <div className="h-5 w-5 rounded-full bg-muted border-2 border-card flex items-center justify-center text-[8px] font-medium text-muted-foreground">
              +{agentCount - 4}
            </div>
          )}
          {agentCount === 0 && <span className="text-[11px] text-muted-foreground">No agents</span>}
        </div>
      </div>

      {integration.lastCallAt && (
        <p className="text-[10px] text-muted-foreground">
          Last used {relativeTime(integration.lastCallAt)}
        </p>
      )}
    </button>
  )
}

// ─── Available card ───────────────────────────────────────────────────────────

function AvailableCard({ integration, onConnect }: { integration: Integration; onConnect: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4 flex flex-col">
      <div className="flex items-center gap-3">
        <IntegrationLogo integration={integration} />
        <div>
          <p className="text-sm font-semibold leading-tight">{integration.name}</p>
          <p className="text-[11px] text-muted-foreground mt-0.5">{integration.category}</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground flex-1 line-clamp-2">{integration.description}</p>

      <Button size="sm" variant="outline" className="w-full" onClick={onConnect}>
        Connect
      </Button>
    </div>
  )
}

// ─── Coming soon card ─────────────────────────────────────────────────────────

function ComingSoonCard({ integration }: { integration: Integration }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/50 p-5 space-y-4 opacity-60 flex flex-col">
      <div className="flex items-center gap-3">
        <div
          className="rounded-xl flex items-center justify-center font-bold text-white/70 flex-shrink-0 grayscale"
          style={{
            backgroundColor: integration.logoColor === '#000000' ? '#18181b' : integration.logoColor,
            width: 44, height: 44, fontSize: 44 * 0.38,
          }}
        >
          {integration.logoLetter}
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">{integration.name}</p>
          <p className="text-[11px] text-muted-foreground mt-0.5">{integration.category}</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground flex-1 line-clamp-2">{integration.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <Clock className="h-3 w-3" />Coming soon
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="h-7 text-xs"
          onClick={() => toast.info(`We'll notify you when ${integration.name} is available!`)}
        >
          Notify me
        </Button>
      </div>
    </div>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({ icon, title, count, description }: {
  icon: React.ReactNode; title: string; count: number; description: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-muted-foreground">{icon}</div>
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold">{title}</h2>
          <span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {count}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
    </div>
  )
}

// ─── Page root ────────────────────────────────────────────────────────────────

export function IntegrationsPage() {
  const [query, setQuery] = useState('')
  const [sheetIntegration, setSheetIntegration] = useState<Integration | null>(null)
  const [connectIntegration, setConnectIntegration] = useState<Integration | null>(null)

  const q = query.toLowerCase()
  const filter = (i: Integration) =>
    i.name.toLowerCase().includes(q) ||
    i.category.toLowerCase().includes(q) ||
    i.description.toLowerCase().includes(q)

  const connected   = ALL.filter(i => i.status === 'connected').filter(filter)
  const available   = ALL.filter(i => i.status === 'available').filter(filter)
  const comingSoon  = ALL.filter(i => i.status === 'coming_soon').filter(filter)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Integrations</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Connect the tools your agents need to work.</p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search integrations…"
            className="pl-9 h-9"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Connected */}
      {connected.length > 0 && (
        <section className="space-y-4">
          <SectionHeader
            icon={<CheckCircle2 className="h-4.5 w-4.5" />}
            title="Connected"
            count={connected.length}
            description="Active integrations your agents are using right now."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {connected.map(i => (
              <ConnectedCard
                key={i.id}
                integration={i}
                onClick={() => setSheetIntegration(i)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Available */}
      {available.length > 0 && (
        <section className="space-y-4">
          <SectionHeader
            icon={<Zap className="h-4.5 w-4.5" />}
            title="Available"
            count={available.length}
            description="Ready to connect — authorize in under a minute."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {available.map(i => (
              <AvailableCard
                key={i.id}
                integration={i}
                onConnect={() => setConnectIntegration(i)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Coming soon */}
      {comingSoon.length > 0 && (
        <section className="space-y-4">
          <SectionHeader
            icon={<Clock className="h-4.5 w-4.5" />}
            title="Coming soon"
            count={comingSoon.length}
            description="These integrations are on our roadmap."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {comingSoon.map(i => (
              <ComingSoonCard key={i.id} integration={i} />
            ))}
          </div>
        </section>
      )}

      {connected.length === 0 && available.length === 0 && comingSoon.length === 0 && (
        <div className="py-20 text-center text-sm text-muted-foreground">
          No integrations match &ldquo;{query}&rdquo;
        </div>
      )}

      {/* Side sheet for connected integrations */}
      <ConnectedSheet
        integration={sheetIntegration}
        open={!!sheetIntegration}
        onOpenChange={v => !v && setSheetIntegration(null)}
      />

      {/* OAuth dialog for available integrations */}
      <ConnectDialog
        integration={connectIntegration}
        open={!!connectIntegration}
        onOpenChange={v => !v && setConnectIntegration(null)}
      />
    </div>
  )
}
