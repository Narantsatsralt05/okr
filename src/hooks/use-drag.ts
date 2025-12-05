import { useCallback, useRef, useEffect } from "react"
import type { Objective } from "@/lib/okr-data"
import { savePositionsToStorage } from "@/lib/storage"

interface UseDragProps {
  objectives: Objective[]
  setObjectives: React.Dispatch<React.SetStateAction<Objective[]>>
  draggingObjective: string | null
  setDraggingObjective: (id: string | null) => void
  setSelectedObjective: (id: string | null) => void
  panOffset: { x: number; y: number }
  zoom: number
  setPanning: (isPanning: boolean) => void
}

export function useDrag({
  objectives,
  setObjectives,
  draggingObjective,
  setDraggingObjective,
  setSelectedObjective,
  panOffset,
  zoom,
  setPanning,
}: UseDragProps) {
  const dragPositionRef = useRef<{ x: number; y: number } | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const draggingNodeRef = useRef<HTMLElement | null>(null)
  const dragOffsetRef = useRef({ x: 0, y: 0 })

  const updateDragPosition = useCallback(
    (clientX: number, clientY: number) => {
      if (!draggingObjective || !draggingNodeRef.current) return

      const newX = (clientX - panOffset.x - dragOffsetRef.current.x) / zoom
      const newY = (clientY - panOffset.y - dragOffsetRef.current.y) / zoom

      const constrainedX = Math.max(0, newX)
      const constrainedY = Math.max(0, newY)

      dragPositionRef.current = { x: constrainedX, y: constrainedY }

      if (draggingNodeRef.current) {
        draggingNodeRef.current.style.left = `${constrainedX}px`
        draggingNodeRef.current.style.top = `${constrainedY}px`
      }
    },
    [draggingObjective, panOffset, zoom],
  )

  const handleDragStart = useCallback(
    (objectiveId: string, e: React.MouseEvent) => {
      e.preventDefault()
      const objective = objectives.find((obj) => obj.id === objectiveId)
      if (!objective?.position) return

      const nodeX = objective.position.x * zoom + panOffset.x
      const nodeY = objective.position.y * zoom + panOffset.y

      dragOffsetRef.current = {
        x: e.clientX - nodeX,
        y: e.clientY - nodeY,
      }

      dragPositionRef.current = { ...objective.position }

      let element = e.currentTarget as HTMLElement
      while (element && !element.hasAttribute("data-objective-id")) {
        element = element.parentElement as HTMLElement
      }
      if (element) {
        draggingNodeRef.current = element
      }

      setDraggingObjective(objectiveId)
      setSelectedObjective(objectiveId)
    },
    [objectives, zoom, panOffset, setDraggingObjective, setSelectedObjective],
  )

  const handleMouseUp = useCallback(() => {
    setPanning(false)
    if (draggingObjective && dragPositionRef.current) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }

      const finalPosition = dragPositionRef.current
      setObjectives((prevObjectives) => {
        const updated = prevObjectives.map((obj) =>
          obj.id === draggingObjective ? { ...obj, position: finalPosition } : obj,
        )
        savePositionsToStorage(updated)
        return updated
      })

      dragPositionRef.current = null
      draggingNodeRef.current = null
      setDraggingObjective(null)
    }
  }, [draggingObjective, setObjectives, setDraggingObjective, setPanning])

  useEffect(() => {
    if (!draggingObjective) return

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        updateDragPosition(e.clientX, e.clientY)
      })
    }

    const handleGlobalMouseUp = () => {
      handleMouseUp()
    }

    window.addEventListener("mousemove", handleGlobalMouseMove)
    window.addEventListener("mouseup", handleGlobalMouseUp)

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove)
      window.removeEventListener("mouseup", handleGlobalMouseUp)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [draggingObjective, updateDragPosition, handleMouseUp])

  return {
    handleDragStart,
    handleMouseUp,
    dragPositionRef,
    animationFrameRef,
    draggingNodeRef,
  }
}

