'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Pencil, Pause, Play } from 'lucide-react'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { OverviewTab } from './tabs/OverviewTab'
import { TasksTab } from './tabs/TasksTab'
import { ConversationsTab } from './tabs/ConversationsTab'
import { IntegrationsTab } from './tabs/IntegrationsTab'
import { SettingsTab } from './tabs/SettingsTab'
import { LogsTab } from './tabs/LogsTab'
import type { Agent } from '@/lib/mock-data'

export function AgentDetail({ agent: initial }: { agent: Agent }) {
  const [status, setStatus] = useState(initial.status)
  const agent = { ...initial, status }

  const togglePause = () => {
    if (status === 'error') { toast.error('Cannot pause an agent in error state'); return }
    const next = status === 'paused' ? 'active' : 'paused'
    setStatus(next as Agent['status'])
    toast.success(next === 'paused' ? `${initial.name} paused` : `${initial.name} resumed`)
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm">
        <Link href="/agents" className="text-muted-foreground hover:text-foreground transition-colors">
          Agents
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-medium">{initial.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-start gap-4">
        <AgentAvatar name={initial.name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold">{initial.name}</h1>
            <StatusBadge status={status} />
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">{initial.role}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={() => toast.info('Edit dialog — coming in Phase 7')}>
            <Pencil className="h-3.5 w-3.5 mr-1.5" />Edit
          </Button>
          <Button variant="outline" size="sm" onClick={togglePause}>
            {status === 'paused'
              ? <><Play className="h-3.5 w-3.5 mr-1.5" />Resume</>
              : <><Pause className="h-3.5 w-3.5 mr-1.5" />Pause</>
            }
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent p-0 h-auto gap-1">
          {(['overview','tasks','conversations','integrations','settings','logs'] as const).map(tab => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 pb-2 capitalize text-sm"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="overview"       className="mt-6"><OverviewTab       agent={agent} /></TabsContent>
        <TabsContent value="tasks"          className="mt-6"><TasksTab          agent={agent} /></TabsContent>
        <TabsContent value="conversations"  className="mt-6"><ConversationsTab  agent={agent} /></TabsContent>
        <TabsContent value="integrations"   className="mt-6"><IntegrationsTab   agent={agent} /></TabsContent>
        <TabsContent value="settings"       className="mt-6"><SettingsTab       agent={agent} /></TabsContent>
        <TabsContent value="logs"           className="mt-6"><LogsTab           agent={agent} /></TabsContent>
      </Tabs>
    </div>
  )
}
