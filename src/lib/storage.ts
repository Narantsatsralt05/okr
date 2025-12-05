import type { Objective } from "@/lib/okr-data"

const POSITIONS_STORAGE_KEY = "okr-node-positions"

export function loadPositionsFromStorage(): Record<string, { x: number; y: number }> {
  if (typeof window === "undefined") return {}
  try {
    const stored = localStorage.getItem(POSITIONS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch {
    return {}
  }
}

export function savePositionsToStorage(objectives: Objective[]) {
  if (typeof window === "undefined") return
  const positions: Record<string, { x: number; y: number }> = {}
  objectives.forEach((obj) => {
    if (obj.position) {
      positions[obj.id] = obj.position
    }
  })
  localStorage.setItem(POSITIONS_STORAGE_KEY, JSON.stringify(positions))
}

