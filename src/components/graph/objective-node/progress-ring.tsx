import { cn } from "@/lib/utils"
import type { Objective } from "@/lib/okr-data"
import { calculateProgress } from "@/lib/okr-data"

interface ProgressRingProps {
  objective: Objective
}

export function ProgressRing({ objective }: ProgressRingProps) {
  const progress = calculateProgress(objective.keyResults)

  return (
    <div className="relative w-14 h-14">
      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-muted/30"
        />
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={`${progress * 1.51} 151`}
          strokeLinecap="round"
          className={cn(
            objective.status === "on-track" && "text-success",
            objective.status === "at-risk" && "text-warning",
            objective.status === "behind" && "text-destructive",
          )}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-foreground">{progress}%</span>
      </div>
    </div>
  )
}

