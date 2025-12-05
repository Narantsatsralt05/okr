"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { initialObjectives, type Objective } from "@/lib/okr-data"
import { useZoom } from "@/hooks/use-zoom"
import { useDrag } from "@/hooks/use-drag"
import { useObjectives } from "@/hooks/use-objectives"
import { useStoredPositions } from "@/hooks/use-stored-positions"
import { CanvasHeader } from "@/components/graph/canvas-header"
import { SidebarPanel } from "@/components/graph/sidebar-panel"
import { CanvasView } from "@/components/graph/canvas-view"
import { ObjectiveFormModal } from "@/components/graph/objective-form-modal"
import { ListView } from "@/components/graph/list-view"

export default function OKRCanvas() {
  // Initialize with default positions first (for SSR compatibility)
  // Positions will be loaded from localStorage in useLayoutEffect
  const [objectives, setObjectives] = useState<Objective[]>(initialObjectives)
  const [selectedQuarter, setSelectedQuarter] = useState("q4-2025")
  const [activeFilter, setActiveFilter] = useState<"all" | "team" | "individual">("all")
  const [statusFilter, setStatusFilter] = useState<"all" | "on-track" | "at-risk" | "behind">("all")
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [viewMode, setViewMode] = useState<"graph" | "list">("graph")
  const [formOpen, setFormOpen] = useState(false)
  const [editingObjective, setEditingObjective] = useState<Objective | null>(null)
  const [draggingObjective, setDraggingObjective] = useState<string | null>(null)

  const canvasRef = useRef<HTMLDivElement>(null)

  useStoredPositions(setObjectives)

  const filteredObjectives = objectives.filter((obj) => {
    const matchesQuarter = obj.quarter === selectedQuarter
    const matchesType =
      activeFilter === "all" ||
      (activeFilter === "team" && obj.ownerType === "team") ||
      (activeFilter === "individual" && obj.ownerType === "individual")
    const matchesStatus = statusFilter === "all" || obj.status === statusFilter
    return matchesQuarter && matchesType && matchesStatus
  })

  const { handleZoomIn, handleZoomOut, handleResetZoom, handleWheel } = useZoom({
    zoom,
    panOffset,
    setZoom,
    setPanOffset,
    canvasRef,
  })

  const { handleDragStart, handleMouseUp: handleDragMouseUp } = useDrag({
    objectives,
    setObjectives,
    draggingObjective,
    setDraggingObjective,
    setSelectedObjective,
    panOffset,
    zoom,
    setPanning: setIsPanning,
  })

  const handleMouseDown = (e: React.MouseEvent) => {
    if (draggingObjective) return
    if (e.button === 0 && (e.target as HTMLElement).classList.contains("canvas-area")) {
      setIsPanning(true)
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
    }
  }

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isPanning) {
        setPanOffset({
          x: e.clientX - panStart.x,
          y: e.clientY - panStart.y,
        })
      }
    },
    [isPanning, panStart, setPanOffset],
  )

  const {
    handleSelectObjective,
    handleUpdateObjective: handleUpdateObjectiveBase,
    handleDeleteObjective,
    handleUpdateKeyResult,
  } = useObjectives({
    objectives,
    setObjectives,
    selectedObjective,
    setSelectedObjective,
  })

  const handleEditObjective = (objective: Objective) => {
    setEditingObjective(objective)
    setFormOpen(true)
  }

  const handleUpdateObjective = (updatedData: Omit<Objective, "id">) => {
    const wasEditing = handleUpdateObjectiveBase(editingObjective, updatedData)
    if (wasEditing) {
      setEditingObjective(null)
    }
  }


  return (
    <div className="flex flex-col h-screen bg-background">
      <CanvasHeader
        selectedQuarter={selectedQuarter}
        onQuarterChange={setSelectedQuarter}
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetZoom={handleResetZoom}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddObjective={() => {
          setEditingObjective(null)
          setFormOpen(true)
        }}
      />

      <div className="flex flex-1 overflow-hidden">
        <SidebarPanel
          objectives={filteredObjectives}
          activeFilter={activeFilter}
          statusFilter={statusFilter}
          onFilterChange={setActiveFilter}
          onStatusFilterChange={setStatusFilter}
          selectedObjective={selectedObjective}
          onSelectObjective={handleSelectObjective}
        />

        {viewMode === "graph" ? (
          <CanvasView
            canvasRef={canvasRef}
            objectives={filteredObjectives}
            selectedObjective={selectedObjective}
            draggingObjective={draggingObjective}
            zoom={zoom}
            panOffset={panOffset}
            isPanning={isPanning}
            viewMode={viewMode}
            onSelectObjective={handleSelectObjective}
            onEditObjective={handleEditObjective}
            onDeleteObjective={handleDeleteObjective}
            onUpdateKeyResult={handleUpdateKeyResult}
            onDragStart={handleDragStart}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleDragMouseUp}
            onWheel={handleWheel}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetZoom={handleResetZoom}
            onViewModeChange={setViewMode}
            onAddObjective={() => {
              setEditingObjective(null)
              setFormOpen(true)
            }}
          />
        ) : (
          <main className="flex-1 overflow-y-auto bg-background">
            <ListView
              objectives={filteredObjectives}
              onEdit={handleEditObjective}
              onDelete={handleDeleteObjective}
              onUpdateKeyResult={handleUpdateKeyResult}
            />
          </main>
        )}
      </div>

      <ObjectiveFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditingObjective(null)
        }}
        onSubmit={handleUpdateObjective}
        editingObjective={editingObjective}
        selectedQuarter={selectedQuarter}
      />
    </div>
  )
}
