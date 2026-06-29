'use client'

import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { ShortcutsOverlay } from './ShortcutsOverlay'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Sidebar />
      <Topbar />
      <main className="pl-60 pt-15">
        <div className="px-8 py-6 min-h-[calc(100vh-60px)]">
          {children}
        </div>
      </main>
      <ShortcutsOverlay />
    </div>
  )
}
