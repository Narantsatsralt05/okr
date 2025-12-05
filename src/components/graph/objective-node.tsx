"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Objective } from "@/lib/okr-data"
import { KeyResultNode } from "./key-result-node"
import { statusColors, statusGlow } from "./objective-node/status-styles"
import { ObjectiveHeader } from "./objective-node/objective-header"
import { ObjectiveInfo } from "./objective-node/objective-info"

interface ObjectiveNodeProps {
  objective: Objective
  isSelected: boolean
  onSelect: () => void
  onEdit: () => void
  onDelete: () => void
  onUpdateKeyResult: (keyResultId: string, value: number) => void
  isDragging?: boolean
  onDragStart: (e: React.MouseEvent) => void
  onDragEnd?: () => void
  style?: React.CSSProperties
}

export function ObjectiveNode({
  objective,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
  onUpdateKeyResult,
  isDragging,
  onDragStart,
  onDragEnd,
  style,
}: ObjectiveNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const nodeStyle: React.CSSProperties = style || {
    left: `${objective.position?.x ?? 100}px`,
    top: `${objective.position?.y ?? 100}px`,
  }

  return (
    <div
      data-objective-id={objective.id}
      className={cn(
        "absolute",
        // Disable transitions during drag for smoother performance
        !isDragging && "transition-all duration-300",
        isSelected && "z-20",
        !isSelected && "z-10",
        isDragging && "z-50 cursor-grabbing opacity-90 scale-105 will-change-transform",
      )}
      style={nodeStyle}
      suppressHydrationWarning
      onClick={onSelect}
    >
      {/* Main Objective Node */}
      <div
        className={cn(
          "w-[320px] rounded-2xl border bg-gradient-to-br backdrop-blur-xl transition-all duration-300",
          statusColors[objective.status],
          isSelected ? statusGlow[objective.status] : "",
          isSelected ? "scale-105" : "hover:scale-102",
          isDragging && "shadow-2xl ring-2 ring-primary/50",
        )}
      >
        <ObjectiveHeader objective={objective} onDragStart={onDragStart} onEdit={onEdit} onDelete={onDelete} />
        <ObjectiveInfo objective={objective} />

        {/* Expand Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsExpanded(!isExpanded)
          }}
          className="w-full py-2 px-4 flex items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors border-t border-border/50"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="h-3 w-3" />
              Hide Key Results
            </>
          ) : (
            <>
              <ChevronDown className="h-3 w-3" />
              Show Key Results
            </>
          )}
        </button>
      </div>

      {/* Key Result Nodes - Expanded */}
      {isExpanded && !isDragging && (
        <div className="mt-3 space-y-2 pl-6">
          {/* Connection Line */}
          <svg
            className="absolute left-[160px] top-[calc(100%+4px)] w-1 h-3 overflow-visible"
            style={{ transform: "translateX(-50%)" }}
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="12"
              stroke="currentColor"
              strokeWidth="2"
              className="text-border animate-pulse"
            />
          </svg>

          {objective.keyResults.map((kr, index) => (
            <KeyResultNode
              key={kr.id}
              keyResult={kr}
              index={index}
              status={objective.status}
              onUpdate={(value) => onUpdateKeyResult(kr.id, value)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
