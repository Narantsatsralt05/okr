import { useLayoutEffect, useRef } from "react"
import type { Objective } from "@/lib/okr-data"
import { loadPositionsFromStorage } from "@/lib/storage"

export function useStoredPositions(setObjectives: React.Dispatch<React.SetStateAction<Objective[]>>) {
  const hasLoadedPositionsRef = useRef(false)

  useLayoutEffect(() => {
    if (hasLoadedPositionsRef.current) return
    hasLoadedPositionsRef.current = true

    const storedPositions = loadPositionsFromStorage()
    if (Object.keys(storedPositions).length > 0) {
      setObjectives((prev) =>
        prev.map((obj) => ({
          ...obj,
          position: storedPositions[obj.id] || obj.position,
        })),
      )
    }
  }, [setObjectives])
}

