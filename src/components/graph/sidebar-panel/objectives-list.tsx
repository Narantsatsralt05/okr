import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { calculateProgress, teams, teamMembers } from "@/lib/okr-data"
import type { Objective } from "@/lib/okr-data"

interface ObjectivesListProps {
  objectives: Objective[]
  selectedObjective: string | null
  onSelectObjective: (id: string) => void
}

export function ObjectivesList({ objectives, selectedObjective, onSelectObjective }: ObjectivesListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-3">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2 mb-2">Objectives</p>
      <div className="space-y-1">
        {objectives.map((obj) => {
          const progress = calculateProgress(obj.keyResults)
          const owner =
            obj.ownerType === "team"
              ? teams.find((t) => t.id === obj.ownerId)
              : teamMembers.find((m) => m.id === obj.ownerId)

          return (
            <button
              key={obj.id}
              onClick={() => onSelectObjective(obj.id)}
              className={cn(
                "w-full p-3 rounded-lg text-left transition-all",
                selectedObjective === obj.id ? "bg-primary/10 border border-primary/20" : "hover:bg-secondary/50",
              )}
            >
              <div className="flex items-start gap-2">
                <div
                  className={cn(
                    "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                    obj.status === "on-track" && "bg-success",
                    obj.status === "at-risk" && "bg-warning",
                    obj.status === "behind" && "bg-destructive",
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{obj.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{owner?.name}</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-medium text-muted-foreground">{progress}%</span>
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

