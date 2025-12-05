"use client"

import { type Objective, calculateProgress, teams, teamMembers } from "@/lib/okr-data"
import { cn } from "@/lib/utils"
import { Target, Users, User, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ListViewProps {
  objectives: Objective[]
  onEdit: (objective: Objective) => void
  onDelete: (id: string) => void
  onUpdateKeyResult: (objectiveId: string, keyResultId: string, value: number) => void
}

export function ListView({ objectives, onEdit, onDelete }: ListViewProps) {
  return (
    <div className="p-6 space-y-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">All Objectives</h2>
        <span className="text-sm text-muted-foreground">{objectives.length} objectives</span>
      </div>

      {objectives.map((objective) => {
        const progress = calculateProgress(objective.keyResults)
        const owner =
          objective.ownerType === "team"
            ? teams.find((t) => t.id === objective.ownerId)
            : teamMembers.find((m) => m.id === objective.ownerId)

        const statusColors = {
          "on-track": "border-success/30 bg-success/5",
          "at-risk": "border-warning/30 bg-warning/5",
          behind: "border-destructive/30 bg-destructive/5",
        }

        const statusDot = {
          "on-track": "bg-success",
          "at-risk": "bg-warning",
          behind: "bg-destructive",
        }

        return (
          <div
            key={objective.id}
            className={cn(
              "rounded-xl border p-5 transition-all hover:shadow-lg glass-card",
              statusColors[objective.status],
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className={cn("w-2.5 h-2.5 rounded-full", statusDot[objective.status])} />
                  <h3 className="text-lg font-semibold text-foreground">{objective.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{objective.description}</p>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    {objective.ownerType === "team" ? <Users className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    <span>{owner?.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Target className="h-4 w-4" />
                    <span>{objective.keyResults.length} Key Results</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-foreground">{progress}%</div>
                  <div className="text-xs text-muted-foreground">Progress</div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass-card">
                    <DropdownMenuItem onClick={() => onEdit(objective)}>
                      <Pencil className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(objective.id)} className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Key Results */}
            <div className="mt-5 pt-4 border-t border-border/50 space-y-3">
              {objective.keyResults.map((kr, index) => {
                const krProgress = Math.min((kr.current / kr.target) * 100, 100)
                return (
                  <div key={kr.id} className="flex items-center gap-4">
                    <span className="text-xs font-medium text-muted-foreground w-8">K{index + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-foreground">{kr.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {kr.current.toLocaleString()} / {kr.target.toLocaleString()} {kr.unit}
                        </span>
                      </div>
                      <Progress value={krProgress} className="h-1.5" />
                    </div>
                    <span className="text-sm font-medium text-foreground w-12 text-right">
                      {Math.round(krProgress)}%
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      {objectives.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <Target className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p>No objectives found</p>
          <p className="text-sm">Create a new objective to get started</p>
        </div>
      )}
    </div>
  )
}
