import { LayoutDashboard, Users, User, Target, TrendingUp, AlertTriangle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Objective } from "@/lib/okr-data"

interface NavigationFiltersProps {
  objectives: Objective[]
  activeFilter: "all" | "team" | "individual"
  statusFilter: "all" | "on-track" | "at-risk" | "behind"
  onFilterChange: (filter: "all" | "team" | "individual") => void
  onStatusFilterChange: (filter: "all" | "on-track" | "at-risk" | "behind") => void
  stats: {
    total: number
    onTrack: number
    atRisk: number
    behind: number
  }
}

export function NavigationFilters({
  objectives,
  activeFilter,
  statusFilter,
  onFilterChange,
  onStatusFilterChange,
  stats,
}: NavigationFiltersProps) {
  const navItems = [
    { id: "all" as const, label: "All Objectives", icon: LayoutDashboard, count: stats.total },
    {
      id: "team" as const,
      label: "Team OKRs",
      icon: Users,
      count: objectives.filter((o) => o.ownerType === "team").length,
    },
    {
      id: "individual" as const,
      label: "Individual OKRs",
      icon: User,
      count: objectives.filter((o) => o.ownerType === "individual").length,
    },
  ]

  const statusItems = [
    { id: "all" as const, label: "All Status", icon: Target, count: stats.total, color: "text-foreground" },
    { id: "on-track" as const, label: "On Track", icon: TrendingUp, count: stats.onTrack, color: "text-success" },
    { id: "at-risk" as const, label: "At Risk", icon: AlertTriangle, count: stats.atRisk, color: "text-warning" },
    { id: "behind" as const, label: "Behind", icon: XCircle, count: stats.behind, color: "text-destructive" },
  ]

  return (
    <>
      <div className="p-3 border-b border-border/50">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-2">Filter By Type</p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onFilterChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                activeFilter === item.id
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  activeFilter === item.id ? "bg-primary/20" : "bg-muted",
                )}
              >
                {item.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-3 border-b border-border/50">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-2">Filter By Status</p>
        <nav className="space-y-1">
          {statusItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onStatusFilterChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                statusFilter === item.id
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
              )}
            >
              <item.icon className={cn("h-4 w-4", item.color)} />
              <span className="flex-1 text-left">{item.label}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-muted">{item.count}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}

