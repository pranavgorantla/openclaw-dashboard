import { notFound } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { AgentDetail } from '@/components/agents/AgentDetail'
import { getAgentById } from '@/lib/mock-data'

export default async function AgentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const agent = getAgentById(id)
  if (!agent) notFound()

  return (
    <AppShell>
      <AgentDetail agent={agent} />
    </AppShell>
  )
}
