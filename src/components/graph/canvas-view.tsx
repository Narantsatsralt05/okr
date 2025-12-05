"use client"

import type React from "react"
import type { Objective } from "@/lib/okr-data"
import { ConnectionLines } from "@/components/graph/connection-lines"
import { ObjectiveNode } from "@/components/graph/objective-node"
import { FloatingControls } from "@/components/graph/floating-controls"

interface CanvasViewProps {
  canvasRef: React.RefObject<HTMLDivElement | null>
  objectives: Objective[]
  selectedObjective: string | null
  draggingObjective: string | null
  zoom: number
  panOffset: { x: number; y: number }
  isPanning: boolean
  viewMode: "graph" | "list"
  onSelectObjective: (id: string) => void
  onEditObjective: (objective: Objective) => void
  onDeleteObjective: (id: string) => void
  onUpdateKeyResult: (objectiveId: string, keyResultId: string, value: number) => void
  onDragStart: (objectiveId: string, e: React.MouseEvent) => void
  onMouseDown: (e: React.MouseEvent) => void
  onMouseMove: (e: React.MouseEvent) => void
  onMouseUp: () => void
  onWheel: (e: React.WheelEvent) => void
  onZoomIn: (e?: React.MouseEvent) => void
  onZoomOut: (e?: React.MouseEvent) => void
  onResetZoom: () => void
  onViewModeChange: (mode: "graph" | "list") => void
  onAddObjective: () => void
}

export function CanvasView({
  canvasRef,
  objectives,
  selectedObjective,
  draggingObjective,
  zoom,
  panOffset,
  isPanning,
  viewMode,
  onSelectObjective,
  onEditObjective,
  onDeleteObjective,
  onUpdateKeyResult,
  onDragStart,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onWheel,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onViewModeChange,
  onAddObjective,
}: CanvasViewProps) {
  return (
    <main
      ref={canvasRef}
      className="flex-1 overflow-hidden relative grid-background canvas-area"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onWheel={onWheel}
      style={{ cursor: draggingObjective ? "grabbing" : isPanning ? "grabbing" : "grab" }}
    >
      <ConnectionLines objectives={objectives} zoom={zoom} panOffset={panOffset} />

      <div
        className="absolute inset-0 transition-transform duration-100"
        style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        {objectives.map((objective) => (
          <ObjectiveNode
            key={objective.id}
            objective={objective}
            isSelected={selectedObjective === objective.id}
            onSelect={() => onSelectObjective(objective.id)}
            onEdit={() => onEditObjective(objective)}
            onDelete={() => onDeleteObjective(objective.id)}
            onUpdateKeyResult={(krId, value) => onUpdateKeyResult(objective.id, krId, value)}
            isDragging={draggingObjective === objective.id}
            onDragStart={(e) => onDragStart(objective.id, e)}
            onDragEnd={() => {}}
            style={{
              left: `${objective.position?.x ?? 100}px`,
              top: `${objective.position?.y ?? 100}px`,
            }}
          />
        ))}
      </div>

      {objectives.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary/50 flex items-center justify-center">
              <span className="text-3xl">🎯</span>
            </div>
            <p className="text-lg font-medium">No objectives found</p>
            <p className="text-sm">Create a new objective to get started</p>
          </div>
        </div>
      )}

      <FloatingControls
        zoom={zoom}
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        onResetZoom={onResetZoom}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        onAddObjective={onAddObjective}
      />
    </main>
  )
}

