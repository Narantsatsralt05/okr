import { useCallback, useRef } from "react"

interface UseZoomProps {
  zoom: number
  panOffset: { x: number; y: number }
  setZoom: (zoom: number | ((z: number) => number)) => void
  setPanOffset: (offset: { x: number; y: number } | ((o: { x: number; y: number }) => { x: number; y: number })) => void
  canvasRef: React.RefObject<HTMLDivElement | null>
}

export function useZoom({ zoom, panOffset, setZoom, setPanOffset, canvasRef }: UseZoomProps) {
  const handleZoomToCursor = useCallback(
    (delta: number, clientX: number, clientY: number) => {
      if (!canvasRef.current) return

      const rect = canvasRef.current.getBoundingClientRect()
      const mouseX = clientX - rect.left
      const mouseY = clientY - rect.top

      // Calculate world position of cursor before zoom
      const worldX = (mouseX - panOffset.x) / zoom
      const worldY = (mouseY - panOffset.y) / zoom

      // Calculate new zoom
      const newZoom = Math.min(Math.max(zoom + delta, 0.5), 1.5)

      // Adjust pan offset so cursor position stays fixed
      const newPanX = mouseX - worldX * newZoom
      const newPanY = mouseY - worldY * newZoom

      setZoom(newZoom)
      setPanOffset({ x: newPanX, y: newPanY })
    },
    [zoom, panOffset, setZoom, setPanOffset, canvasRef],
  )

  const handleZoomIn = (e?: React.MouseEvent) => {
    if (e && canvasRef.current) {
      handleZoomToCursor(0.1, e.clientX, e.clientY)
    } else {
      // Fallback: zoom to center if no mouse event
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect()
        handleZoomToCursor(0.1, rect.left + rect.width / 2, rect.top + rect.height / 2)
      }
    }
  }

  const handleZoomOut = (e?: React.MouseEvent) => {
    if (e && canvasRef.current) {
      handleZoomToCursor(-0.1, e.clientX, e.clientY)
    } else {
      // Fallback: zoom to center if no mouse event
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect()
        handleZoomToCursor(-0.1, rect.left + rect.width / 2, rect.top + rect.height / 2)
      }
    }
  }

  const handleResetZoom = () => {
    setZoom(1)
    setPanOffset({ x: 0, y: 0 })
  }

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.05 : 0.05
      handleZoomToCursor(delta, e.clientX, e.clientY)
    }
  }

  return {
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    handleWheel,
    handleZoomToCursor,
  }
}

