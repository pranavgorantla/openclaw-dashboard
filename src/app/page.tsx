import { AppShell } from '@/components/layout/AppShell'
import { KPIRow } from '@/components/overview/KPIRow'
import { ActivityFeed } from '@/components/overview/ActivityFeed'
import { AgentsOnline } from '@/components/overview/AgentsOnline'
import { TaskCompletionChart } from '@/components/overview/TaskCompletionChart'
import { TasksByAgentChart } from '@/components/overview/TasksByAgentChart'

export default function OverviewPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Your AI workforce at a glance.</p>
        </div>

        <KPIRow />

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <ActivityFeed />
          </div>
          <AgentsOnline />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TaskCompletionChart />
          <TasksByAgentChart />
        </div>
      </div>
    </AppShell>
  )
}
