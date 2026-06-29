'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Bot, ListChecks, Plug, LayoutDashboard, BarChart3 } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { agents, tasks, integrations } from '@/lib/mock-data'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (v: boolean) => void
}

type Result = {
  id: string
  label: string
  sublabel?: string
  href: string
  icon: React.ReactNode
}

const PAGES: Result[] = [
  { id: 'overview', label: 'Overview', href: '/', icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: 'agents', label: 'Agents', href: '/agents', icon: <Bot className="h-4 w-4" /> },
  { id: 'tasks', label: 'Tasks', href: '/tasks', icon: <ListChecks className="h-4 w-4" /> },
  { id: 'integrations', label: 'Integrations', href: '/integrations', icon: <Plug className="h-4 w-4" /> },
  { id: 'kpis', label: 'KPIs', href: '/kpis', icon: <BarChart3 className="h-4 w-4" /> },
]

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onOpenChange(true)
      }
      if (e.key === '?' && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        onOpenChange(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onOpenChange])

  const results: Result[] = [
    ...PAGES.filter(p => p.label.toLowerCase().includes(query.toLowerCase())),
    ...agents
      .filter(a => a.name.toLowerCase().includes(query.toLowerCase()) || a.role.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 4)
      .map(a => ({ id: a.id, label: a.name, sublabel: a.role, href: `/agents/${a.id}`, icon: <Bot className="h-4 w-4" /> })),
    ...tasks
      .filter(t => t.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 3)
      .map(t => ({ id: t.id, label: t.name, sublabel: 'Task', href: '/tasks', icon: <ListChecks className="h-4 w-4" /> })),
    ...integrations
      .filter(i => i.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 3)
      .map(i => ({ id: i.id, label: i.name, sublabel: i.category, href: '/integrations', icon: <Plug className="h-4 w-4" /> })),
  ]

  const navigate = (href: string) => {
    router.push(href)
    onOpenChange(false)
    setQuery('')
  }

  return (
    <Dialog open={open} onOpenChange={v => { onOpenChange(v); if (!v) setQuery('') }}>
      <DialogContent className="p-0 gap-0 max-w-xl overflow-hidden">
        <div className="flex items-center border-b border-border px-4">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <Input
            autoFocus
            placeholder="Search agents, tasks, integrations…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0 h-12 text-sm"
          />
        </div>
        <div className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">No results for &ldquo;{query}&rdquo;</p>
          ) : (
            <ul>
              {results.map(r => (
                <li key={r.id + r.href}>
                  <button
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/50 text-left transition-colors"
                    onClick={() => navigate(r.href)}
                  >
                    <span className="text-muted-foreground">{r.icon}</span>
                    <span className="flex-1 min-w-0">
                      <span className="text-sm font-medium block truncate">{r.label}</span>
                      {r.sublabel && <span className="text-xs text-muted-foreground">{r.sublabel}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-border px-4 py-2 flex gap-4 text-xs text-muted-foreground">
          <span><kbd className="bg-muted px-1 rounded border border-border">↵</kbd> open</span>
          <span><kbd className="bg-muted px-1 rounded border border-border">esc</kbd> close</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
