'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TASKS_BY_AGENT } from '@/lib/metrics'

const tickStyle = { fontSize: 11, fill: 'hsl(var(--muted-foreground))' }

export function TasksByAgentChart() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">Tasks Completed by Agent</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={TASKS_BY_AGENT}
              layout="vertical"
              margin={{ top: 0, right: 8, left: 8, bottom: 0 }}
            >
              <CartesianGrid horizontal={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
              <XAxis type="number" tick={tickStyle} tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                tick={tickStyle}
                tickLine={false}
                axisLine={false}
                width={40}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: 12,
                }}
                cursor={{ fill: 'hsl(var(--muted))', opacity: 0.5 }}
              />
              <Bar dataKey="count" name="Tasks" radius={[0, 3, 3, 0]} isAnimationActive={false}>
                {TASKS_BY_AGENT.map((_, i) => (
                  <Cell
                    key={i}
                    fill={`hsl(217 91% ${Math.max(35, 60 - i * 4)}%)`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
