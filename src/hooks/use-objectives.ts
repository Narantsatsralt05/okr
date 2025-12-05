import { useCallback } from "react"
import type { Objective } from "@/lib/okr-data"
import { savePositionsToStorage } from "@/lib/storage"

interface UseObjectivesProps {
  objectives: Objective[]
  setObjectives: React.Dispatch<React.SetStateAction<Objective[]>>
  selectedObjective: string | null
  setSelectedObjective: (id: string | null) => void
}

export function useObjectives({
  objectives,
  setObjectives,
  selectedObjective,
  setSelectedObjective,
}: UseObjectivesProps) {
  const handleSelectObjective = useCallback(
    (id: string) => {
      setSelectedObjective(selectedObjective === id ? null : id)
    },
    [selectedObjective, setSelectedObjective],
  )

  const handleAddObjective = useCallback(
    (newObjective: Omit<Objective, "id">) => {
      const objective: Objective = {
        ...newObjective,
        id: `obj-${Date.now()}`,
      }
      const updatedObjectives = [...objectives, objective]
      setObjectives(updatedObjectives)
      savePositionsToStorage(updatedObjectives)
    },
    [objectives, setObjectives],
  )

  const handleUpdateObjective = useCallback(
    (editingObjective: Objective | null, updatedData: Omit<Objective, "id">) => {
      if (editingObjective) {
        const updatedObjectives = objectives.map((obj) =>
          obj.id === editingObjective.id ? { ...updatedData, id: editingObjective.id } : obj,
        )
        setObjectives(updatedObjectives)
        savePositionsToStorage(updatedObjectives)
        return true
      } else {
        handleAddObjective(updatedData)
        return false
      }
    },
    [objectives, setObjectives, handleAddObjective],
  )

  const handleDeleteObjective = useCallback(
    (id: string) => {
      const updatedObjectives = objectives.filter((obj) => obj.id !== id)
      setObjectives(updatedObjectives)
      if (selectedObjective === id) setSelectedObjective(null)
      savePositionsToStorage(updatedObjectives)
    },
    [objectives, setObjectives, selectedObjective, setSelectedObjective],
  )

  const handleUpdateKeyResult = useCallback(
    (objectiveId: string, keyResultId: string, value: number) => {
      setObjectives(
        objectives.map((obj) => {
          if (obj.id !== objectiveId) return obj
          return {
            ...obj,
            keyResults: obj.keyResults.map((kr) => (kr.id === keyResultId ? { ...kr, current: value } : kr)),
          }
        }),
      )
    },
    [objectives, setObjectives],
  )

  return {
    handleSelectObjective,
    handleAddObjective,
    handleUpdateObjective,
    handleDeleteObjective,
    handleUpdateKeyResult,
  }
}

