"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { teams, teamMembers, type Objective, calculateProgress } from "@/lib/okr-data"
import { cn } from "@/lib/utils"

interface TeamOverviewProps {
  objectives: Objective[]
}

export function TeamOverview({ objectives }: TeamOverviewProps) {
  const teamStats = teams.map((team) => {
    const teamObjectives = objectives.filter((o) => o.ownerType === "team" && o.ownerId === team.id)
    const avgProgress =
      teamObjectives.length > 0
        ? Math.round(
            teamObjectives.reduce((acc, obj) => acc + calculateProgress(obj.keyResults), 0) / teamObjectives.length,
          )
        : 0
    const members = teamMembers.filter((m) => m.teamId === team.id)
    return { ...team, objectives: teamObjectives.length, progress: avgProgress, members }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Team Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {teamStats.map((team) => (
          <div key={team.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-full", team.color)} />
                <span className="font-medium text-sm">{team.name}</span>
              </div>
              <span className="text-sm font-semibold">{team.progress}%</span>
            </div>
            <Progress value={team.progress} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{team.objectives} objectives</span>
              <div className="flex -space-x-2">
                {team.members.slice(0, 3).map((member) => (
                  <Avatar key={member.id} className="w-6 h-6 border-2 border-background">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-[10px]">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
                {team.members.length > 3 && (
                  <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-medium">
                    +{team.members.length - 3}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
