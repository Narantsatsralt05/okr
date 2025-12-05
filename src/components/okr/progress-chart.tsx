"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Objective, calculateProgress } from "@/lib/okr-data"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ProgressChartProps {
  objectives: Objective[]
}

export function ProgressChart({ objectives }: ProgressChartProps) {
  // Simulated weekly progress data
  const weeklyData = [
    { week: "Week 1", progress: 15 },
    { week: "Week 2", progress: 28 },
    { week: "Week 3", progress: 35 },
    { week: "Week 4", progress: 42 },
    { week: "Week 5", progress: 48 },
    { week: "Week 6", progress: 55 },
    { week: "Week 7", progress: 62 },
    {
      week: "Week 8",
      progress:
        objectives.length > 0
          ? Math.round(objectives.reduce((acc, obj) => acc + calculateProgress(obj.keyResults), 0) / objectives.length)
          : 68,
    },
  ]

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-lg">Quarterly Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.15 250)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.55 0.15 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0 0)" vertical={false} />
              <XAxis
                dataKey="week"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "oklch(0.45 0 0)" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "oklch(0.45 0 0)" }}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(1 0 0)",
                  border: "1px solid oklch(0.91 0 0)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
                formatter={(value: number) => [`${value}%`, "Progress"]}
              />
              <Area
                type="monotone"
                dataKey="progress"
                stroke="oklch(0.55 0.15 250)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorProgress)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
