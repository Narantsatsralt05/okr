import { GripVertical, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { statusDot } from "./status-styles"
import type { Objective } from "@/lib/okr-data"

interface ObjectiveHeaderProps {
  objective: Objective
  onDragStart: (e: React.MouseEvent) => void
  onEdit: () => void
  onDelete: () => void
}

export function ObjectiveHeader({ objective, onDragStart, onEdit, onDelete }: ObjectiveHeaderProps) {
  return (
    <div className="p-4 pb-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className="cursor-grab active:cursor-grabbing p-1 -ml-1 rounded hover:bg-white/10 transition-colors"
            onMouseDown={(e) => {
              e.stopPropagation()
              onDragStart(e)
            }}
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className={cn("w-2 h-2 rounded-full animate-pulse", statusDot[objective.status])} />
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Objective</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card">
            <DropdownMenuItem onClick={onEdit}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDelete} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="text-base font-semibold text-foreground mt-2 leading-tight">{objective.title}</h3>
      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{objective.description}</p>
    </div>
  )
}

