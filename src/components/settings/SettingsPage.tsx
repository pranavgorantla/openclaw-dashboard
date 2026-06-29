'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Copy, Eye, EyeOff, Plus, Trash2, RefreshCw, Check, Sun, Moon, Monitor, Crown, Shield, User as UserIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter,
} from '@/components/ui/dialog'
import { AgentAvatar } from '@/components/shared/AgentAvatar'
import { cn } from '@/lib/utils'

// ─── Mock data ────────────────────────────────────────────────────────────────

const TEAM_MEMBERS = [
  { id: 'u1', name: 'Alex Chen',        email: 'alex@acmecorp.com',   role: 'owner',  avatarColor: 'bg-violet-500' },
  { id: 'u2', name: 'Sarah Kim',        email: 'sarah@acmecorp.com',  role: 'admin',  avatarColor: 'bg-blue-500'   },
  { id: 'u3', name: 'Marcus Thompson',  email: 'marcus@acmecorp.com', role: 'member', avatarColor: 'bg-emerald-500'},
  { id: 'u4', name: 'Jamie Rodriguez',  email: 'jamie@acmecorp.com',  role: 'member', avatarColor: 'bg-amber-500'  },
]

const API_KEYS_INIT = [
  { id: 'k1', name: 'Production',  key: 'sk-oc-prod-....3f4a', createdAt: 'Jan 10, 2026', lastUsed: 'Today',          scope: 'Full access' },
  { id: 'k2', name: 'Development', key: 'sk-oc-dev-....8b2c',  createdAt: 'Mar 5, 2026',  lastUsed: '3 days ago',     scope: 'Full access' },
  { id: 'k3', name: 'Read-only',   key: 'sk-oc-ro-....1a9e',   createdAt: 'Apr 20, 2026', lastUsed: 'Never',          scope: 'Read only'  },
]

const ROLE_LABELS: Record<string, string> = { owner: 'Owner', admin: 'Admin', member: 'Member' }

const ROLE_ICON: Record<string, React.ReactNode> = {
  owner:  <Crown  className="h-3.5 w-3.5 text-amber-500" />,
  admin:  <Shield className="h-3.5 w-3.5 text-blue-500" />,
  member: <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />,
}

// ─── Sub-tabs ─────────────────────────────────────────────────────────────────

function WorkspaceTab() {
  const [saved, setSaved] = useState(false)
  const save = () => { setSaved(true); toast.success('Workspace settings saved'); setTimeout(() => setSaved(false), 2000) }

  return (
    <div className="space-y-6 max-w-xl">
      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label>Company name</Label>
          <Input defaultValue="Acme Corp" />
        </div>
        <div className="space-y-1.5">
          <Label>Industry</Label>
          <Select defaultValue="technology">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {['Technology','Finance','Healthcare','Retail','Manufacturing','Other'].map(i => (
                <SelectItem key={i} value={i.toLowerCase()}>{i}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Website</Label>
          <Input defaultValue="https://acmecorp.com" type="url" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Timezone</Label>
            <Select defaultValue="et">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pt">Pacific Time (PT)</SelectItem>
                <SelectItem value="mt">Mountain Time (MT)</SelectItem>
                <SelectItem value="ct">Central Time (CT)</SelectItem>
                <SelectItem value="et">Eastern Time (ET)</SelectItem>
                <SelectItem value="utc">UTC</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Language</Label>
            <Select defaultValue="en">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <Button onClick={save} className="gap-2">
        {saved ? <Check className="h-4 w-4" /> : null}
        {saved ? 'Saved!' : 'Save changes'}
      </Button>
    </div>
  )
}

function TeamTab() {
  const [members, setMembers] = useState(TEAM_MEMBERS)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [email, setEmail]   = useState('')
  const [role,  setRole]    = useState('member')

  const invite = () => {
    if (!email.trim()) { toast.error('Email required'); return }
    toast.success(`Invitation sent to ${email}`)
    setEmail(''); setRole('member'); setInviteOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">{members.length} members</p>
          <p className="text-xs text-muted-foreground">Manage who has access to this workspace.</p>
        </div>
        <Button size="sm" onClick={() => setInviteOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />Invite member
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        {members.map((m, i) => (
          <div key={m.id} className={cn('flex items-center gap-3 px-4 py-3 hover:bg-muted/30', i > 0 && 'border-t border-border')}>
            <div
              className={cn('h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0', m.avatarColor)}
            >
              {m.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{m.name} {m.id === 'u1' && <span className="text-[10px] text-muted-foreground">(you)</span>}</p>
              <p className="text-[11px] text-muted-foreground">{m.email}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {ROLE_ICON[m.role]}
              {m.role === 'owner' ? (
                <Badge variant="outline" className="text-[10px] h-5 border-amber-300 text-amber-600 bg-amber-50 dark:bg-amber-950/30">Owner</Badge>
              ) : (
                <Select value={m.role} onValueChange={v => {
                  setMembers(prev => prev.map(x => x.id === m.id ? { ...x, role: v } : x))
                  toast.success(`${m.name}'s role updated to ${ROLE_LABELS[v]}`)
                }}>
                  <SelectTrigger className="h-7 w-24 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="member">Member</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
            {m.role !== 'owner' && (
              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive"
                onClick={() => { setMembers(prev => prev.filter(x => x.id !== m.id)); toast.success(`${m.name} removed`) }}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        ))}
      </div>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Invite team member</DialogTitle>
            <DialogDescription>Send an invite link to a new team member.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Email address</Label>
              <Input placeholder="colleague@company.com" value={email} onChange={e => setEmail(e.target.value)} type="email" autoFocus />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin — full access</SelectItem>
                  <SelectItem value="member">Member — view and run only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button onClick={invite}>Send invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BillingTab() {
  const usage = { agents: 8, maxAgents: 10, tasks: 30, maxTasks: 50, storage: 2.4, maxStorage: 10 }
  const UsageBar = ({ value, max, label }: { value: number; max: number; label: string }) => (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value} / {max}</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div className={cn('h-full rounded-full', (value / max) >= 0.9 ? 'bg-amber-500' : 'bg-primary')} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  )
  return (
    <div className="space-y-6 max-w-xl">
      {/* Plan card */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold">Pro Plan</p>
              <Badge className="text-[10px] h-4 bg-primary/10 text-primary border-primary/20">Active</Badge>
            </div>
            <p className="text-2xl font-bold mt-1">$299 <span className="text-sm font-normal text-muted-foreground">/ month</span></p>
          </div>
          <Button variant="outline" size="sm">Manage subscription</Button>
        </div>
        <Separator />
        <div className="space-y-3">
          <UsageBar value={usage.agents} max={usage.maxAgents} label="Agents" />
          <UsageBar value={usage.tasks}  max={usage.maxTasks}  label="Active tasks" />
          <UsageBar value={usage.storage} max={usage.maxStorage} label="Storage (GB)" />
        </div>
      </div>
      {/* Upgrade */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">Upgrade to Enterprise</p>
          <p className="text-sm text-muted-foreground mt-0.5">Unlimited agents, custom models, SSO, SLA guarantee.</p>
        </div>
        <Button size="sm" onClick={() => toast.info('Upgrade flow — contact sales@openclaw.ai')}>Talk to sales</Button>
      </div>
      {/* Billing history */}
      <div className="space-y-3">
        <p className="text-sm font-medium">Billing history</p>
        <div className="rounded-xl border border-border overflow-hidden">
          {[
            { date: 'Jun 1, 2026',  amount: '$299.00', status: 'Paid' },
            { date: 'May 1, 2026',  amount: '$299.00', status: 'Paid' },
            { date: 'Apr 1, 2026',  amount: '$299.00', status: 'Paid' },
          ].map((row, i) => (
            <div key={i} className={cn('flex items-center justify-between px-4 py-3 text-sm', i > 0 && 'border-t border-border')}>
              <span className="text-muted-foreground">{row.date}</span>
              <div className="flex items-center gap-3">
                <span className="font-medium">{row.amount}</span>
                <Badge variant="outline" className="text-[10px] h-4 text-green-600 border-green-300 bg-green-50 dark:bg-green-950/30">{row.status}</Badge>
                <Button variant="ghost" size="sm" className="h-6 text-xs">Download</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function APIKeysTab() {
  const [keys, setKeys] = useState(API_KEYS_INIT)
  const [visible, setVisible] = useState<Record<string, boolean>>({})
  const [newKeyOpen, setNewKeyOpen] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyScope, setNewKeyScope] = useState('full')
  const [createdKey, setCreatedKey] = useState<string | null>(null)

  const createKey = () => {
    if (!newKeyName.trim()) { toast.error('Key name required'); return }
    const key = `sk-oc-${newKeyScope === 'full' ? 'prod' : 'ro'}-${Math.random().toString(36).slice(2, 10)}`
    setCreatedKey(key)
    setKeys(prev => [...prev, {
      id: `k${Date.now()}`, name: newKeyName,
      key: `sk-oc-...${key.slice(-4)}`, createdAt: 'Today', lastUsed: 'Never',
      scope: newKeyScope === 'full' ? 'Full access' : 'Read only',
    }])
  }

  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key).catch(() => {})
    toast.success('API key copied to clipboard')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Use API keys to authenticate with the OpenClaw AI API.</p>
        <Button size="sm" onClick={() => setNewKeyOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" />Create key
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        {keys.map((k, i) => (
          <div key={k.id} className={cn('flex items-center gap-3 px-4 py-3 hover:bg-muted/20', i > 0 && 'border-t border-border')}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{k.name}</p>
                <Badge variant="outline" className="text-[10px] h-4">{k.scope}</Badge>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <code className="text-[11px] text-muted-foreground font-mono">
                  {visible[k.id] ? k.key : k.key.replace(/sk-oc-[^.]+\.+/, 'sk-oc-●●●●')}
                </code>
                <button onClick={() => setVisible(v => ({ ...v, [k.id]: !v[k.id] }))} className="text-muted-foreground hover:text-foreground">
                  {visible[k.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </button>
              </div>
            </div>
            <div className="text-right text-[11px] text-muted-foreground shrink-0">
              <p>Created {k.createdAt}</p>
              <p>Last used {k.lastUsed}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyKey(k.key)}>
              <Copy className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive"
              onClick={() => { setKeys(prev => prev.filter(x => x.id !== k.id)); toast.success('API key revoked') }}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>

      <Dialog open={newKeyOpen} onOpenChange={v => { setNewKeyOpen(v); if (!v) { setCreatedKey(null); setNewKeyName(''); setNewKeyScope('full') } }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{createdKey ? 'API key created' : 'Create API key'}</DialogTitle>
          </DialogHeader>
          {createdKey ? (
            <div className="space-y-3">
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-700 dark:text-amber-400">
                Copy this key now — it will not be shown again.
              </div>
              <div className="flex items-center gap-2 rounded-md border border-border p-2.5 bg-muted/40">
                <code className="flex-1 text-xs font-mono break-all text-foreground">{createdKey}</code>
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => copyKey(createdKey)}>
                  <Copy className="h-3.5 w-3.5" />
                </Button>
              </div>
              <Button className="w-full" onClick={() => setNewKeyOpen(false)}>Done</Button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Key name</Label>
                  <Input placeholder="e.g. Production, CI, Staging…" value={newKeyName} onChange={e => setNewKeyName(e.target.value)} autoFocus />
                </div>
                <div className="space-y-1.5">
                  <Label>Permissions</Label>
                  <Select value={newKeyScope} onValueChange={setNewKeyScope}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Full access — read and write</SelectItem>
                      <SelectItem value="read">Read only — no writes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setNewKeyOpen(false)}>Cancel</Button>
                <Button onClick={createKey}>Create key</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    taskCompleted:  { email: true,  inApp: true  },
    taskFailed:     { email: true,  inApp: true  },
    agentError:     { email: true,  inApp: true  },
    agentPaused:    { email: false, inApp: true  },
    weeklyDigest:   { email: true,  inApp: false },
    billingAlerts:  { email: true,  inApp: false },
    integrationDown:{ email: true,  inApp: true  },
  })
  const toggle = (key: keyof typeof prefs, channel: 'email' | 'inApp') => {
    setPrefs(p => ({ ...p, [key]: { ...p[key], [channel]: !p[key][channel] } }))
    toast.success('Notification preference updated')
  }
  const ROWS = [
    { key: 'taskCompleted',   label: 'Task completed',            desc: 'When an agent finishes a task successfully' },
    { key: 'taskFailed',      label: 'Task failed',               desc: 'When a task fails or errors out' },
    { key: 'agentError',      label: 'Agent error',               desc: 'When an agent enters an error state' },
    { key: 'agentPaused',     label: 'Agent paused',              desc: 'When an agent is paused by the system' },
    { key: 'weeklyDigest',    label: 'Weekly digest',             desc: 'Summary of agent activity every Monday' },
    { key: 'billingAlerts',   label: 'Billing alerts',            desc: 'Usage limits, invoices, and payment issues' },
    { key: 'integrationDown', label: 'Integration disconnected',  desc: 'When a connected integration goes offline' },
  ] as const
  return (
    <div className="space-y-4 max-w-2xl">
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_80px] bg-muted/30 border-b border-border px-4 py-2.5 text-xs font-medium text-muted-foreground">
          <span>Event</span><span className="text-center">Email</span><span className="text-center">In-app</span>
        </div>
        {ROWS.map((row, i) => {
          const p = prefs[row.key]
          return (
            <div key={row.key} className={cn('grid grid-cols-[1fr_80px_80px] items-center px-4 py-3 hover:bg-muted/20', i > 0 && 'border-t border-border')}>
              <div>
                <p className="text-sm font-medium">{row.label}</p>
                <p className="text-[11px] text-muted-foreground">{row.desc}</p>
              </div>
              <div className="flex justify-center"><Switch checked={p.email}  onCheckedChange={() => toggle(row.key, 'email')}  className="scale-90" /></div>
              <div className="flex justify-center"><Switch checked={p.inApp}  onCheckedChange={() => toggle(row.key, 'inApp')}  className="scale-90" /></div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AppearanceTab() {
  const { theme, setTheme } = useTheme()
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable')

  const ThemeOption = ({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) => (
    <button
      onClick={() => setTheme(value)}
      className={cn(
        'flex flex-col items-center gap-2 rounded-xl border p-4 transition-colors w-full',
        theme === value ? 'border-primary bg-primary/8' : 'border-border hover:border-primary/40'
      )}
    >
      <div className={cn('h-10 w-10 rounded-full flex items-center justify-center', theme === value ? 'text-primary' : 'text-muted-foreground')}>
        {icon}
      </div>
      <span className={cn('text-xs font-medium', theme === value ? 'text-primary' : 'text-muted-foreground')}>{label}</span>
    </button>
  )

  return (
    <div className="space-y-6 max-w-md">
      <div className="space-y-3">
        <Label>Theme</Label>
        <div className="grid grid-cols-3 gap-3">
          <ThemeOption value="light"  label="Light"  icon={<Sun  className="h-5 w-5" />} />
          <ThemeOption value="dark"   label="Dark"   icon={<Moon className="h-5 w-5" />} />
          <ThemeOption value="system" label="System" icon={<Monitor className="h-5 w-5" />} />
        </div>
      </div>

      <Separator />

      <div className="space-y-3">
        <Label>Density</Label>
        <div className="grid grid-cols-2 gap-3">
          {(['comfortable', 'compact'] as const).map(d => (
            <button
              key={d}
              onClick={() => { setDensity(d); toast.info(`Density set to ${d}`) }}
              className={cn(
                'rounded-xl border p-4 text-left transition-colors',
                density === d ? 'border-primary bg-primary/8' : 'border-border hover:border-primary/40'
              )}
            >
              <p className={cn('text-sm font-medium capitalize', density === d ? 'text-primary' : '')}>{d}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {d === 'comfortable' ? 'More whitespace, easier to scan' : 'Tighter spacing, more visible at once'}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Page root ────────────────────────────────────────────────────────────────

const TABS = [
  { value: 'workspace',    label: 'Workspace',    component: WorkspaceTab    },
  { value: 'team',         label: 'Team',         component: TeamTab         },
  { value: 'billing',      label: 'Billing',      component: BillingTab      },
  { value: 'api-keys',     label: 'API Keys',     component: APIKeysTab      },
  { value: 'notifications',label: 'Notifications',component: NotificationsTab},
  { value: 'appearance',   label: 'Appearance',   component: AppearanceTab   },
]

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your workspace, team, and preferences.</p>
      </div>

      <Tabs defaultValue="workspace">
        <TabsList className="w-auto">
          {TABS.map(t => (
            <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
          ))}
        </TabsList>
        {TABS.map(({ value, component: Component }) => (
          <TabsContent key={value} value={value} className="mt-6">
            <Component />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
