"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Target, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"
import { type Objective, calculateProgress } from "@/lib/okr-data"

interface StatsCardsProps {
  objectives: Objective[]
}

export function StatsCards({ objectives }: StatsCardsProps) {
  const totalObjectives = objectives.length
  const avgProgress =
    objectives.length > 0
      ? Math.round(objectives.reduce((acc, obj) => acc + calculateProgress(obj.keyResults), 0) / objectives.length)
      : 0
  const onTrackCount = objectives.filter((o) => o.status === "on-track").length
  const atRiskCount = objectives.filter((o) => o.status === "at-risk" || o.status === "behind").length

  const stats = [
    {
      label: "Total Objectives",
      value: totalObjectives,
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Avg Progress",
      value: `${avgProgress}%`,
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "On Track",
      value: onTrackCount,
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Need Attention",
      value: atRiskCount,
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
