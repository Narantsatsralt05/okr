export interface KeyResult {
  id: string
  title: string
  target: number
  current: number
  unit: string
}

export interface Objective {
  id: string
  title: string
  description: string
  keyResults: KeyResult[]
  ownerId: string
  ownerType: "team" | "individual"
  quarter: string
  status: "on-track" | "at-risk" | "behind"
  position?: { x: number; y: number }
}

export interface Team {
  id: string
  name: string
  members: TeamMember[]
  color: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  teamId: string
}

export { quarters, teams, teamMembers, initialObjectives } from "./okr-data/initial-data"

export function calculateProgress(keyResults: KeyResult[]): number {
  if (keyResults.length === 0) return 0
  const totalProgress = keyResults.reduce((acc, kr) => {
    const progress = Math.min((kr.current / kr.target) * 100, 100)
    return acc + progress
  }, 0)
  return Math.round(totalProgress / keyResults.length)
}

export function getStatusColor(status: Objective["status"]): string {
  switch (status) {
    case "on-track":
      return "bg-success"
    case "at-risk":
      return "bg-warning"
    case "behind":
      return "bg-destructive"
    default:
      return "bg-muted"
  }
}

export function getStatusLabel(status: Objective["status"]): string {
  switch (status) {
    case "on-track":
      return "On Track"
    case "at-risk":
      return "At Risk"
    case "behind":
      return "Behind"
    default:
      return "Unknown"
  }
}
