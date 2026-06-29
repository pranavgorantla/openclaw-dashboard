'use client'

import { useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useUIState } from '@/store/ui-state'

type Shortcut = { keys: string[]; action: string }
type Group = { title: string; shortcuts: Shortcut[] }

const GROUPS: Group[] = [
  {
    title: 'Navigation',
    shortcuts: [
      { keys: ['G', 'O'], action: 'Go to Overview' },
      { keys: ['G', 'A'], action: 'Go to Agents' },
      { keys: ['G', 'T'], action: 'Go to Tasks' },
      { keys: ['G', 'I'], action: 'Go to Integrations' },
      { keys: ['G', 'K'], action: 'Go to KPIs' },
      { keys: ['G', 'L'], action: 'Go to Activity Log' },
      { keys: ['G', 'S'], action: 'Go to Settings' },
    ],
  },
  {
    title: 'Global',
    shortcuts: [
      { keys: ['⌘', 'K'], action: 'Open command palette' },
      { keys: ['?'],       action: 'Show keyboard shortcuts' },
      { keys: ['Esc'],     action: 'Close dialog / dismiss' },
    ],
  },
  {
    title: 'Agents',
    shortcuts: [
      { keys: ['N'],       action: 'New agent' },
      { keys: ['⌘', 'F'], action: 'Search agents' },
    ],
  },
  {
    title: 'Tasks',
    shortcuts: [
      { keys: ['N'],       action: 'New task' },
      { keys: ['1'],       action: 'Active tab' },
      { keys: ['2'],       action: 'Scheduled tab' },
      { keys: ['3'],       action: 'Recurring tab' },
      { keys: ['4'],       action: 'Completed tab' },
    ],
  },
]

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="inline-flex items-center justify-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground shadow-sm min-w-6">
      {children}
    </kbd>
  )
}

export function ShortcutsOverlay() {
  const { shortcutsOpen, setShortcutsOpen, commandOpen } = useUIState()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (commandOpen) return
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        const tag = (e.target as HTMLElement)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
        e.preventDefault()
        setShortcutsOpen(!shortcutsOpen)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [commandOpen, shortcutsOpen, setShortcutsOpen])

  return (
    <Dialog open={shortcutsOpen} onOpenChange={setShortcutsOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-2">
          {GROUPS.map(group => (
            <div key={group.title} className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{group.title}</p>
              <div className="space-y-1.5">
                {group.shortcuts.map(({ keys, action }) => (
                  <div key={action} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-foreground">{action}</span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {keys.map((k, i) => (
                        <span key={i} className="flex items-center gap-0.5">
                          <Kbd>{k}</Kbd>
                          {i < keys.length - 1 && (
                            <span className="text-[10px] text-muted-foreground mx-0.5">then</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground text-center pt-2 border-t border-border">
          Press <Kbd>?</Kbd> to toggle this overlay
        </p>
      </DialogContent>
    </Dialog>
  )
}
