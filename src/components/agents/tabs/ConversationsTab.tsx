'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { conversations } from '@/lib/mock-conversations'
import { shortDateTime, duration } from '@/lib/formatters'
import type { Agent } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

function StatusIcon({ status }: { status: string }) {
  if (status === 'completed') return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
  if (status === 'failed')    return <XCircle className="h-4 w-4 text-red-500" />
  return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
}

export function ConversationsTab({ agent }: { agent: Agent }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const agentConvs = conversations.filter(c => c.agentId === agent.id)

  if (agentConvs.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground text-sm">
        No conversations recorded for this agent yet.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {agentConvs.map(conv => {
        const isOpen = expanded === conv.id
        return (
          <Card key={conv.id} className="overflow-hidden">
            <button
              className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/30 transition-colors"
              onClick={() => setExpanded(isOpen ? null : conv.id)}
            >
              <StatusIcon status={conv.status} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{conv.title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {shortDateTime(conv.startedAt)} · {duration(conv.durationSec)} · {conv.messages.filter(m => m.role !== 'system').length} messages
                </p>
              </div>
              <Badge variant="outline" className={cn('text-[10px] shrink-0',
                conv.status === 'completed' ? 'text-emerald-600 border-emerald-200' :
                conv.status === 'failed'    ? 'text-red-600 border-red-200' :
                                              'text-blue-600 border-blue-200'
              )}>
                {conv.status}
              </Badge>
              {isOpen ? <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />}
            </button>

            {isOpen && (
              <CardContent className="p-0 border-t border-border">
                <ScrollArea className="max-h-80">
                  <div className="p-4 space-y-3">
                    {conv.messages.map((msg, i) => {
                      if (msg.role === 'system') return (
                        <div key={i} className="rounded-md bg-muted/50 px-3 py-2">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">System</p>
                          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{msg.content}</p>
                        </div>
                      )
                      return (
                        <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-start' : 'justify-end')}>
                          <div className={cn(
                            'max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap',
                            msg.role === 'user'
                              ? 'bg-muted text-foreground'
                              : 'bg-primary text-primary-foreground'
                          )}>
                            {msg.content}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            )}
          </Card>
        )
      })}
    </div>
  )
}
