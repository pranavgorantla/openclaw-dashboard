'use client'

import { useState } from 'react'
import { Edit2, Check, Plus, Download } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { GridKPICard } from './GridCard'
import { AddCardDialog } from './AddCardDialog'
import { PerformanceTable } from './PerformanceTable'
import { useKPIStore } from '@/store/kpi-config'
import type { MetricKey, ViewMode } from '@/store/kpi-config'

export function KPIsPage() {
  const { cards, setCards, updateCard, addCard, removeCard } = useKPIStore()
  const [editMode, setEditMode] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId]  = useState<string | null>(null)

  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return
    const arr = [...cards]
    const from = arr.findIndex(c => c.id === dragId)
    const to   = arr.findIndex(c => c.id === targetId)
    const [moved] = arr.splice(from, 1)
    arr.splice(to, 0, moved)
    setCards(arr)
    setDragId(null)
    setOverId(null)
  }

  const handleAddCard = (metric: MetricKey, viewMode: ViewMode) => {
    addCard({ id: `kpi-${Date.now()}`, metric, viewMode, size: 'sm' })
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">KPIs</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {editMode ? 'Drag to reorder · resize · change view mode' : 'Your key performance metrics at a glance.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('Report exported', { description: 'CSV download started.' })}
          >
            <Download className="h-4 w-4 mr-1.5" />Export
          </Button>
          {editMode ? (
            <Button size="sm" onClick={() => setEditMode(false)}>
              <Check className="h-4 w-4 mr-1.5" />Done editing
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setEditMode(true)}>
              <Edit2 className="h-4 w-4 mr-1.5" />Edit board
            </Button>
          )}
        </div>
      </div>

      {/* KPI grid */}
      <section>
        <div className="grid grid-cols-4 gap-4">
          {cards.map(card => (
            <div
              key={card.id}
              className={
                card.size === 'sm' ? 'col-span-1' :
                card.size === 'md' ? 'col-span-2' : 'col-span-4'
              }
              draggable={editMode}
              onDragStart={() => setDragId(card.id)}
              onDragEnd={() => { setDragId(null); setOverId(null) }}
              onDragOver={e => { e.preventDefault(); setOverId(card.id) }}
              onDrop={() => handleDrop(card.id)}
            >
              <GridKPICard
                card={card}
                editMode={editMode}
                isDragging={dragId === card.id}
                isOver={overId === card.id && dragId !== card.id}
                onRemove={() => removeCard(card.id)}
                onUpdateViewMode={vm => updateCard(card.id, { viewMode: vm })}
                onUpdateSize={sz => updateCard(card.id, { size: sz })}
              />
            </div>
          ))}

          {/* Add card slot */}
          {editMode && (
            <div className="col-span-1">
              <button
                onClick={() => setAddOpen(true)}
                className="w-full h-full min-h-32 rounded-xl border-2 border-dashed border-border hover:border-primary/40 hover:bg-muted/30 transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground"
              >
                <Plus className="h-5 w-5" />
                <span className="text-xs font-medium">Add metric</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Performance by agent */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Performance by Agent</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Click column headers to sort.</p>
        </div>
        <PerformanceTable />
      </section>

      <AddCardDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        usedMetrics={cards.map(c => c.metric)}
        onAdd={handleAddCard}
      />
    </div>
  )
}
