"use client"

import { teams } from "@/lib/okr-data"
import { calculateProgress } from "@/lib/okr-data"
import type { Objective } from "@/lib/okr-data"
import { StatsOverview } from "./sidebar-panel/stats-overview"
import { NavigationFilters } from "./sidebar-panel/navigation-filters"
import { ObjectivesList } from "./sidebar-panel/objectives-list"

interface SidebarPanelProps {
  objectives: Objective[]
  activeFilter: "all" | "team" | "individual"
  statusFilter: "all" | "on-track" | "at-risk" | "behind"
  onFilterChange: (filter: "all" | "team" | "individual") => void
  onStatusFilterChange: (filter: "all" | "on-track" | "at-risk" | "behind") => void
  selectedObjective: string | null
  onSelectObjective: (id: string) => void
}

export function SidebarPanel({
  objectives,
  activeFilter,
  statusFilter,
  onFilterChange,
  onStatusFilterChange,
  selectedObjective,
  onSelectObjective,
}: SidebarPanelProps) {
  const stats = {
    total: objectives.length,
    onTrack: objectives.filter((o) => o.status === "on-track").length,
    atRisk: objectives.filter((o) => o.status === "at-risk").length,
    behind: objectives.filter((o) => o.status === "behind").length,
    avgProgress: Math.round(
      objectives.reduce((acc, o) => acc + calculateProgress(o.keyResults), 0) / objectives.length || 0,
    ),
  }

  return (
    <aside className="w-72 border-r border-border/50 bg-sidebar/50 backdrop-blur-xl flex flex-col">
      <StatsOverview total={stats.total} avgProgress={stats.avgProgress} onTrack={stats.onTrack} />
      <NavigationFilters
        objectives={objectives}
        activeFilter={activeFilter}
        statusFilter={statusFilter}
        onFilterChange={onFilterChange}
        onStatusFilterChange={onStatusFilterChange}
        stats={stats}
      />
      <ObjectivesList
        objectives={objectives}
        selectedObjective={selectedObjective}
        onSelectObjective={onSelectObjective}
      />
      <div className="p-3 border-t border-border/50">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-2">Teams</p>
        <div className="flex flex-wrap gap-1">
          {teams.map((team) => (
            <span key={team.id} className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground">
              {team.name}
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}
