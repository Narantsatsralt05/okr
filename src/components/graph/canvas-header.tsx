"use client"

import { Plus, ZoomIn, ZoomOut, Maximize2, Grid3X3, LayoutList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { quarters } from "@/lib/okr-data"
import { cn } from "@/lib/utils"

interface CanvasHeaderProps {
  selectedQuarter: string
  onQuarterChange: (quarter: string) => void
  zoom: number
  onZoomIn: (e?: React.MouseEvent) => void
  onZoomOut: (e?: React.MouseEvent) => void
  onResetZoom: () => void
  viewMode: "graph" | "list"
  onViewModeChange: (mode: "graph" | "list") => void
  onAddObjective: () => void
}

export function CanvasHeader({
  selectedQuarter,
  onQuarterChange,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  viewMode,
  onViewModeChange,
  onAddObjective,
}: CanvasHeaderProps) {
  const currentQuarter = quarters.find((q) => q.id === selectedQuarter)

  return (
    <header className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-lg font-bold text-primary-foreground">O</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">OKR Canvas</h1>
            <p className="text-xs text-muted-foreground">Node Graph View</p>
          </div>
        </div>

        <div className="h-8 w-px bg-border/50" />

        <Select value={selectedQuarter} onValueChange={onQuarterChange}>
          <SelectTrigger className="w-[140px] h-9 bg-secondary/50 border-border/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="glass-card">
            {quarters.map((q) => (
              <SelectItem key={q.id} value={q.id}>
                {q.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        {/* View Mode Toggle */}
        <div className="flex items-center bg-secondary/50 rounded-lg p-1 gap-1">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-3 rounded-md",
              viewMode === "graph" && "bg-primary text-primary-foreground hover:bg-primary",
            )}
            onClick={() => onViewModeChange("graph")}
          >
            <Grid3X3 className="h-4 w-4 mr-1" />
            Graph
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-7 px-3 rounded-md",
              viewMode === "list" && "bg-primary text-primary-foreground hover:bg-primary",
            )}
            onClick={() => onViewModeChange("list")}
          >
            <LayoutList className="h-4 w-4 mr-1" />
            List
          </Button>
        </div>

        <div className="h-8 w-px bg-border/50 mx-2" />

        {/* Zoom Controls */}
        <div className="flex items-center bg-secondary/50 rounded-lg p-1 gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onZoomOut} disabled={zoom <= 0.5}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs font-medium text-muted-foreground w-12 text-center">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onZoomIn} disabled={zoom >= 1.5}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onResetZoom}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="h-8 w-px bg-border/50 mx-2" />

        <Button onClick={onAddObjective} className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          New Objective
        </Button>
      </div>
    </header>
  )
}
