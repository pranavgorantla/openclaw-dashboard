import { agents, tasks, integrations } from './mock-data'
import type { MetricKey } from '@/store/kpi-config'

export type MetricMeta = {
  label: string
  description: string
  changeLabel: string
  lowerIsBetter?: boolean
}

export const METRIC_META: Record<MetricKey, MetricMeta> = {
  active_agents:     { label: 'Active Agents',      description: 'Agents currently processing tasks',        changeLabel: 'vs yesterday' },
  tasks_today:       { label: 'Tasks Today',         description: 'Tasks run or scheduled for today',         changeLabel: 'vs yesterday' },
  success_rate:      { label: 'Success Rate',        description: 'Average task success rate across agents',  changeLabel: 'vs last week' },
  spend_month:       { label: 'Spend This Month',    description: 'Total agent compute costs this month',     changeLabel: 'vs last month' },
  avg_duration:      { label: 'Avg Duration',        description: 'Average task completion time',             changeLabel: 'vs last week', lowerIsBetter: true },
  tokens_consumed:   { label: 'Tokens Consumed',     description: 'LLM tokens used this month',              changeLabel: 'vs last month' },
  integration_calls: { label: 'Integration Calls',   description: 'External API calls made this month',      changeLabel: 'vs last month' },
  error_rate:        { label: 'Error Rate',          description: 'Percentage of tasks that failed',         changeLabel: 'vs last week', lowerIsBetter: true },
  time_saved:        { label: 'Time Saved',          description: 'Estimated hours of manual work automated', changeLabel: 'this month' },
}

export type MetricValue = {
  value: number
  formatted: string
  change: number
  sparkline: { v: number }[]
}

export function computeMetric(key: MetricKey): MetricValue {
  switch (key) {
    case 'active_agents': {
      const n = agents.filter(a => a.status === 'active').length
      return { value: n, formatted: String(n), change: 0, sparkline: [4,4,5,4,4,4,4].map(v => ({ v })) }
    }
    case 'tasks_today': {
      const today = '2026-06-28'
      const n = tasks.filter(t =>
        t.lastRunAt?.startsWith(today) ||
        t.nextRunAt?.startsWith(today) ||
        t.status === 'running'
      ).length
      return { value: n, formatted: String(n), change: 14.3, sparkline: [8,10,9,12,11,10,n].map(v => ({ v })) }
    }
    case 'success_rate': {
      const n = agents.reduce((s, a) => s + a.stats.successRate, 0) / agents.length
      return { value: n, formatted: `${n.toFixed(1)}%`, change: 1.2, sparkline: [93.8,94.2,95.1,94.8,95.4,95.8,n].map(v => ({ v })) }
    }
    case 'spend_month': {
      const n = agents.reduce((s, a) => s + a.stats.costThisMonth, 0)
      return { value: n, formatted: `$${n.toFixed(0)}`, change: 8.4, sparkline: [420,480,510,490,540,580,n].map(v => ({ v })) }
    }
    case 'avg_duration': {
      const withDuration = tasks.filter(t => t.durationSec)
      const n = Math.round(withDuration.reduce((s, t) => s + (t.durationSec ?? 0), 0) / withDuration.length)
      return { value: n, formatted: `${n}s`, change: -5.2, sparkline: [220,210,195,185,175,168,n].map(v => ({ v })) }
    }
    case 'tokens_consumed': {
      const n = 2_840_000
      return { value: n, formatted: `${(n/1000).toFixed(0)}K`, change: 22.1, sparkline: [1800,2100,2300,2500,2650,2750,2840].map(v => ({ v: v*1000 })) }
    }
    case 'integration_calls': {
      const n = integrations.reduce((s, i) => s + i.callsThisMonth, 0)
      return { value: n, formatted: n.toLocaleString(), change: 18.7, sparkline: [18000,21000,23500,25000,27000,28000,n].map(v => ({ v })) }
    }
    case 'error_rate': {
      const n = parseFloat(((tasks.filter(t => t.status === 'failed').length / tasks.length) * 100).toFixed(1))
      return { value: n, formatted: `${n}%`, change: -2.4, sparkline: [8.5,7.2,6.8,6.1,5.5,5.0,n].map(v => ({ v })) }
    }
    case 'time_saved': {
      return { value: 1240, formatted: '1,240h', change: 31.0, sparkline: [680,780,890,990,1080,1160,1240].map(v => ({ v })) }
    }
  }
}

// ─── Task completion time series (30 days) ────────────────────────────────

export const TASK_COMPLETION_SERIES = [
  { date: 'Jun 1',  completed: 7,  failed: 1 },
  { date: 'Jun 2',  completed: 9,  failed: 0 },
  { date: 'Jun 3',  completed: 6,  failed: 2 },
  { date: 'Jun 4',  completed: 11, failed: 0 },
  { date: 'Jun 5',  completed: 8,  failed: 1 },
  { date: 'Jun 6',  completed: 5,  failed: 0 },
  { date: 'Jun 7',  completed: 4,  failed: 0 },
  { date: 'Jun 8',  completed: 12, failed: 1 },
  { date: 'Jun 9',  completed: 14, failed: 0 },
  { date: 'Jun 10', completed: 10, failed: 2 },
  { date: 'Jun 11', completed: 13, failed: 1 },
  { date: 'Jun 12', completed: 9,  failed: 0 },
  { date: 'Jun 13', completed: 7,  failed: 0 },
  { date: 'Jun 14', completed: 6,  failed: 0 },
  { date: 'Jun 15', completed: 15, failed: 1 },
  { date: 'Jun 16', completed: 18, failed: 0 },
  { date: 'Jun 17', completed: 11, failed: 2 },
  { date: 'Jun 18', completed: 14, failed: 1 },
  { date: 'Jun 19', completed: 16, failed: 0 },
  { date: 'Jun 20', completed: 9,  failed: 0 },
  { date: 'Jun 21', completed: 8,  failed: 1 },
  { date: 'Jun 22', completed: 17, failed: 0 },
  { date: 'Jun 23', completed: 20, failed: 1 },
  { date: 'Jun 24', completed: 13, failed: 2 },
  { date: 'Jun 25', completed: 18, failed: 0 },
  { date: 'Jun 26', completed: 15, failed: 1 },
  { date: 'Jun 27', completed: 19, failed: 0 },
  { date: 'Jun 28', completed: 8,  failed: 1 },
]

// ─── Tasks by agent ───────────────────────────────────────────────────────

export const TASKS_BY_AGENT = agents
  .map(a => ({ name: a.name, count: a.stats.tasksCompleted }))
  .sort((a, b) => b.count - a.count)
