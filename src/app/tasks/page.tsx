import { AppShell } from '@/components/layout/AppShell'
import { TasksPage } from '@/components/tasks/TasksPage'

export default function Page() {
  return (
    <AppShell>
      <TasksPage />
    </AppShell>
  )
}
