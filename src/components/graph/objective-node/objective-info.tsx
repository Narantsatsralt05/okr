import { Users, User, Target } from "lucide-react"
import { teams, teamMembers } from "@/lib/okr-data"
import type { Objective } from "@/lib/okr-data"
import { ProgressRing } from "./progress-ring"

interface ObjectiveInfoProps {
  objective: Objective
}

export function ObjectiveInfo({ objective }: ObjectiveInfoProps) {
  const owner =
    objective.ownerType === "team"
      ? teams.find((t) => t.id === objective.ownerId)
      : teamMembers.find((m) => m.id === objective.ownerId)

  return (
    <div className="px-4 pb-3">
      <div className="flex items-center gap-4">
        <ProgressRing objective={objective} />

        <div className="flex-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {objective.ownerType === "team" ? <Users className="h-3 w-3" /> : <User className="h-3 w-3" />}
            <span>{owner?.name || "Unknown"}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <Target className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{objective.keyResults.length} Key Results</span>
          </div>
        </div>
      </div>
    </div>
  )
}

