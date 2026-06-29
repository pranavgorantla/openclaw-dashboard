import { AppShell } from '@/components/layout/AppShell'
import { AgentsTable } from '@/components/agents/AgentsTable'

export default function AgentsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your AI agent fleet.</p>
        </div>
        <AgentsTable />
      </div>
    </AppShell>
  )
}
