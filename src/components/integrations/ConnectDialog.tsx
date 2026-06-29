'use client'

import { useState, useEffect } from 'react'
import { Check, ShieldCheck, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Integration } from '@/lib/mock-data'

type Step = 'review' | 'connecting' | 'success'

const PERMISSIONS: Record<string, string[]> = {
  'int-jira':        ['Create and update issues', 'Read projects and sprints', 'Access attachments and comments'],
  'int-salesforce':  ['Read contacts, leads, and accounts', 'Create and update opportunities', 'Access activity history'],
  'int-asana':       ['Read projects and tasks', 'Create and update tasks', 'Access team workspaces'],
  'int-teams':       ['Read channels and messages', 'Post messages to channels', 'Access team membership'],
  'int-outlook':     ['Read and send emails', 'Access calendar events', 'Manage contacts'],
  'int-airtable':    ['Read base records and views', 'Create and update records', 'Access table schema'],
}

function defaultPermissions(integration: Integration): string[] {
  const specific = PERMISSIONS[integration.id]
  if (specific) return specific
  return [
    `Read ${integration.category.toLowerCase()} data`,
    'Access linked accounts and configurations',
    'Write data on behalf of agents',
  ]
}

function IntegrationLogo({ integration, size = 48 }: { integration: Integration; size?: number }) {
  const bg = integration.logoColor === '#000000' ? '#18181b' : integration.logoColor
  return (
    <div
      className="rounded-2xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-sm"
      style={{ backgroundColor: bg, width: size, height: size, fontSize: size * 0.4 }}
    >
      {integration.logoLetter}
    </div>
  )
}

export function ConnectDialog({ integration, open, onOpenChange }: {
  integration: Integration | null
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [step, setStep] = useState<Step>('review')

  useEffect(() => {
    if (!open) { setTimeout(() => setStep('review'), 300) }
  }, [open])

  useEffect(() => {
    if (step !== 'connecting') return
    const t = setTimeout(() => setStep('success'), 1800)
    return () => clearTimeout(t)
  }, [step])

  if (!integration) return null
  const perms = defaultPermissions(integration)

  return (
    <Dialog open={open} onOpenChange={v => { onOpenChange(v) }}>
      <DialogContent className="max-w-md">
        {step === 'review' && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3 mb-1">
                <IntegrationLogo integration={integration} size={44} />
                <div>
                  <DialogTitle>Connect {integration.name}</DialogTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{integration.category}</p>
                </div>
              </div>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <p className="text-sm text-muted-foreground">{integration.description}</p>
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground mb-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  OpenClaw AI will request these permissions:
                </div>
                {perms.map(p => (
                  <div key={p} className="flex items-start gap-2 text-sm">
                    <Check className="h-3.5 w-3.5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground">
                You can revoke access at any time from this page. OpenClaw AI agents will only use this integration for authorized tasks.
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button onClick={() => setStep('connecting')}>
                Authorize with {integration.name}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 'connecting' && (
          <div className="py-10 flex flex-col items-center gap-6 text-center">
            <IntegrationLogo integration={integration} size={56} />
            <div className="space-y-2">
              <p className="font-medium">Connecting to {integration.name}…</p>
              <p className="text-sm text-muted-foreground">Redirecting to authorization page</p>
            </div>
            <Loader2 className="h-7 w-7 text-primary animate-spin" />
            <div className="w-48 h-1.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-[progress_1.8s_ease-in-out_forwards]" />
            </div>
          </div>
        )}

        {step === 'success' && (
          <>
            <div className="py-8 flex flex-col items-center gap-4 text-center">
              <div className="relative">
                <IntegrationLogo integration={integration} size={56} />
                <div className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-full bg-green-500 flex items-center justify-center shadow">
                  <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-lg font-semibold">{integration.name} connected!</p>
                <p className="text-sm text-muted-foreground">
                  Agents can now use {integration.name} for their tasks.
                </p>
              </div>
              <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 px-4 py-3 text-sm text-green-700 dark:text-green-400 w-full">
                Authorization successful — permissions granted.
              </div>
            </div>
            <DialogFooter>
              <Button className="w-full" onClick={() => {
                toast.success(`${integration.name} connected`, { description: 'Ready to use with your agents.' })
                onOpenChange(false)
              }}>
                Done
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
