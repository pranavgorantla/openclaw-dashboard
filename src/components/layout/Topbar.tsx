'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Search, Bell, Sun, Moon, Monitor, ChevronDown, Settings, CreditCard, LogOut, User, Keyboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CommandPalette } from './CommandPalette'
import { useUIState } from '@/store/ui-state'

const WORKSPACES = ['Acme Corp', 'Bright Ventures', 'Northstar Labs']

const NOTIFICATIONS = [
  { id: '1', title: 'Inbox Triager completed 24 emails', time: '2m ago', read: false },
  { id: '2', title: 'Sales SDR flagged a high-priority lead', time: '14m ago', read: false },
  { id: '3', title: 'Code Reviewer found 3 issues in PR #482', time: '1h ago', read: false },
  { id: '4', title: 'Invoice Processor task failed — retry queued', time: '2h ago', read: true },
  { id: '5', title: 'New agent "Data Cleaner" was created', time: '3h ago', read: true },
]

export function Topbar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [workspace, setWorkspace] = useState(WORKSPACES[0])
  const [commandOpen, setCommandOpen] = useState(false)
  const [notifications, setNotifications] = useState(NOTIFICATIONS)

  useEffect(() => { setMounted(true) }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  const ThemeIcon = mounted
    ? (theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor)
    : Monitor

  const { setShortcutsOpen } = useUIState()

  const cycleTheme = () => {
    if (theme === 'system') setTheme('light')
    else if (theme === 'light') setTheme('dark')
    else setTheme('system')
  }

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })))

  return (
    <>
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <header className="fixed top-0 left-60 right-0 z-20 flex h-15 items-center border-b border-border bg-card px-6 gap-4">
        {/* Workspace switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1.5 font-medium">
              {workspace}
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Workspaces</DropdownMenuLabel>
            {WORKSPACES.map(ws => (
              <DropdownMenuItem key={ws} onClick={() => setWorkspace(ws)}>
                {ws}
                {ws === workspace && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Search */}
        <Button
          variant="outline"
          size="sm"
          className="flex-1 max-w-xs justify-start gap-2 text-muted-foreground font-normal"
          onClick={() => setCommandOpen(true)}
        >
          <Search className="h-3.5 w-3.5" />
          Search agents, tasks…
          <kbd className="ml-auto text-xs bg-muted px-1.5 py-0.5 rounded border border-border font-mono">⌘K</kbd>
        </Button>

        <div className="ml-auto flex items-center gap-2">
          {/* Keyboard shortcuts hint */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShortcutsOpen(true)} title="Keyboard shortcuts (?)">
            <Keyboard className="h-4 w-4" />
          </Button>

          {/* Theme toggle */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={cycleTheme}>
            <ThemeIcon className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 relative">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 text-[10px] flex items-center justify-center bg-primary text-primary-foreground">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <p className="text-sm font-semibold">Notifications</p>
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={markAllRead}>
                    Mark all read
                  </Button>
                )}
              </div>
              <div className="divide-y divide-border">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors ${!n.read ? 'bg-primary/5' : ''}`}
                    onClick={() => setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x))}
                  >
                    <div className="flex gap-2 items-start">
                      {!n.read && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                      <div className={!n.read ? '' : 'ml-3.5'}>
                        <p className="text-sm leading-snug">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 pl-1 pr-2">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">AC</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">Alex Chen</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="font-normal">
                <p className="text-sm font-medium">Alex Chen</p>
                <p className="text-xs text-muted-foreground">alex@acmecorp.com</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem><User className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
              <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
              <DropdownMenuItem><CreditCard className="mr-2 h-4 w-4" />Billing</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive"><LogOut className="mr-2 h-4 w-4" />Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </>
  )
}
