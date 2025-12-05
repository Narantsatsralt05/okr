"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, ChevronUp, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { type Objective, calculateProgress, getStatusLabel, teams, teamMembers } from "@/lib/okr-data"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { ProgressRing } from "./progress-ring"

interface ObjectiveCardProps {
  objective: Objective
  onEdit: (objective: Objective) => void
  onDelete: (id: string) => void
  onUpdateKeyResult: (objectiveId: string, keyResultId: string, value: number) => void
}

export function ObjectiveCard({ objective, onEdit, onDelete, onUpdateKeyResult }: ObjectiveCardProps) {
  const [expanded, setExpanded] = useState(false)
  const progress = calculateProgress(objective.keyResults)

  const owner =
    objective.ownerType === "team"
      ? teams.find((t) => t.id === objective.ownerId)
      : teamMembers.find((m) => m.id === objective.ownerId)

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="relative">
              <ProgressRing progress={progress} size={56} strokeWidth={5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-foreground truncate">{objective.title}</h3>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs",
                    objective.status === "on-track" && "bg-success/10 text-success hover:bg-success/20",
                    objective.status === "at-risk" && "bg-warning/10 text-warning-foreground hover:bg-warning/20",
                    objective.status === "behind" && "bg-destructive/10 text-destructive hover:bg-destructive/20",
                  )}
                >
                  {getStatusLabel(objective.status)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1">{objective.description}</p>
              <div className="flex items-center gap-2 mt-2">
                {objective.ownerType === "individual" && owner && "avatar" in owner && (
                  <Avatar className="w-5 h-5">
                    <AvatarImage src={owner.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{owner.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <span className="text-xs text-muted-foreground">
                  {owner?.name || "Unknown"} • {objective.keyResults.length} Key Results
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setExpanded(!expanded)}>
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(objective)}>
                  <Pencil className="w-4 h-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(objective.id)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="pt-0">
          <div className="space-y-4 mt-2">
            {objective.keyResults.map((kr, index) => {
              const krProgress = Math.min((kr.current / kr.target) * 100, 100)
              return (
                <div key={kr.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      KR{index + 1}: {kr.title}
                    </span>
                    <span className="font-medium tabular-nums">
                      {kr.current} / {kr.target} {kr.unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Progress value={krProgress} className="h-2 flex-1" />
                    <input
                      type="range"
                      min={0}
                      max={kr.target * 1.2}
                      step={kr.target / 100}
                      value={kr.current}
                      onChange={(e) => onUpdateKeyResult(objective.id, kr.id, Number.parseFloat(e.target.value))}
                      className="w-20 h-1 accent-primary cursor-pointer"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      )}
    </Card>
  )
}
