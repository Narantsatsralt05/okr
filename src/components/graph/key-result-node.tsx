"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import type { KeyResult } from "@/lib/okr-data"
import { Slider } from "@/components/ui/slider"
import { TrendingUp, Minus } from "lucide-react"

interface KeyResultNodeProps {
  keyResult: KeyResult
  index: number
  status: "on-track" | "at-risk" | "behind"
  onUpdate: (value: number) => void
}

export function KeyResultNode({ keyResult, index, status, onUpdate }: KeyResultNodeProps) {
  const [isEditing, setIsEditing] = useState(false)
  const progress = Math.min((keyResult.current / keyResult.target) * 100, 100)

  const statusBorder = {
    "on-track": "border-success/20 hover:border-success/40",
    "at-risk": "border-warning/20 hover:border-warning/40",
    behind: "border-destructive/20 hover:border-destructive/40",
  }

  const progressColor = {
    "on-track": "bg-success",
    "at-risk": "bg-warning",
    behind: "bg-destructive",
  }

  return (
    <div
      className={cn(
        "relative w-[280px] rounded-xl border bg-card/50 backdrop-blur-sm p-3 transition-all duration-200",
        statusBorder[status],
        "animate-in slide-in-from-top-2",
        isEditing && "ring-1 ring-primary/50",
      )}
      style={{ animationDelay: `${index * 50}ms` }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Connection dot */}
      <div className="absolute -left-[9px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-border" />

      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
          <span className="text-xs font-semibold text-muted-foreground">K{index + 1}</span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{keyResult.title}</p>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-muted/50 overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-500", progressColor[status])}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-medium text-foreground tabular-nums">{Math.round(progress)}%</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {keyResult.current.toLocaleString()} / {keyResult.target.toLocaleString()} {keyResult.unit}
            </span>
            {progress >= 100 ? <TrendingUp className="h-3 w-3 text-success" /> : <Minus className="h-3 w-3" />}
          </div>

          {/* Interactive Slider */}
          <div className="mt-3">
            <Slider
              value={[keyResult.current]}
              min={0}
              max={keyResult.target * 1.2}
              step={keyResult.target / 100}
              onValueChange={(v) => onUpdate(v[0])}
              onPointerDown={() => setIsEditing(true)}
              onPointerUp={() => setIsEditing(false)}
              className="cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
