import type { Task } from './mock-data'

export function describeCron(cron: string): string {
  const map: Record<string, string> = {
    '0 8 * * *':   'Daily at 8 AM',
    '0 8 * * 1-5': 'Weekdays at 8 AM',
    '0 2 * * *':   'Daily at 2 AM',
    '0 3 1 * *':   'Monthly, 1st at 3 AM',
    '0 4 1 * *':   'Monthly, 1st at 4 AM',
    '0 6 1 * *':   'Monthly, 1st at 6 AM',
    '0 7 * * 1':   'Mondays at 7 AM',
    '0 9 * * *':   'Daily at 9 AM',
    '0 17 * * 5':  'Fridays at 5 PM',
    '0 18 * * 1-5':'Weekdays at 6 PM',
    '0 10 * * 3':  'Wednesdays at 10 AM',
  }
  return map[cron] ?? cron
}

// Tab groupings
export const activeTasks    = (tasks: Task[]) => tasks.filter(t => t.status === 'running' || t.status === 'queued')
export const scheduledTasks = (tasks: Task[]) => tasks.filter(t => t.status === 'scheduled')
export const recurringTasks = (tasks: Task[]) => tasks.filter(t => t.type === 'recurring')
export const completedTasks = (tasks: Task[]) => tasks.filter(t => t.status === 'completed' || t.status === 'failed' || t.status === 'paused')

export const PRIORITY_BADGE: Record<string, string> = {
  urgent: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800',
  high:   'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800',
  normal: 'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400',
  low:    'bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-500',
}
