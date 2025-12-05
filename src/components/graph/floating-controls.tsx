"use client"

import { Plus, ZoomIn, ZoomOut, Maximize2, Grid3X3, LayoutList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FloatingControlsProps {
  zoom: number
  onZoomIn: (e?: React.MouseEvent) => void
  onZoomOut: (e?: React.MouseEvent) => void
  onResetZoom: () => void
  viewMode: "graph" | "list"
  onViewModeChange: (mode: "graph" | "list") => void
  onAddObjective: () => void
}

export function FloatingControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  viewMode,
  onViewModeChange,
  onAddObjective,
}: FloatingControlsProps) {
  return (
    <div className="absolute bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* View Mode Toggle */}
      <div className="flex flex-col bg-background/90 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg p-1.5 gap-1">
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-9 px-3 rounded-lg justify-start",
            viewMode === "graph" && "bg-primary text-primary-foreground hover:bg-primary",
          )}
          onClick={() => onViewModeChange("graph")}
        >
          <Grid3X3 className="h-4 w-4 mr-2" />
          Graph
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-9 px-3 rounded-lg justify-start",
            viewMode === "list" && "bg-primary text-primary-foreground hover:bg-primary",
          )}
          onClick={() => onViewModeChange("list")}
        >
          <LayoutList className="h-4 w-4 mr-2" />
          List
        </Button>
      </div>

      {/* Zoom Controls */}
      <div className="flex flex-col bg-background/90 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg p-1.5 gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9"
          onClick={(e) => onZoomIn(e)}
          disabled={zoom >= 1.5}
          title="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground text-center border-t border-border/50">
          {Math.round(zoom * 100)}%
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9"
          onClick={(e) => onZoomOut(e)}
          disabled={zoom <= 0.5}
          title="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <div className="border-t border-border/50" />
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9"
          onClick={onResetZoom}
          title="Reset Zoom"
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Add Objective Button */}
      <Button
        onClick={onAddObjective}
        className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 shadow-lg"
        size="icon"
        title="Add Objective"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </div>
  )
}

