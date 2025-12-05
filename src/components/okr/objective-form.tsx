"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2 } from "lucide-react"
import { type Objective, type KeyResult, teams, teamMembers } from "@/lib/okr-data"

interface ObjectiveFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (objective: Omit<Objective, "id">) => void
  editingObjective?: Objective | null
  selectedQuarter: string
}

export function ObjectiveForm({ open, onClose, onSubmit, editingObjective, selectedQuarter }: ObjectiveFormProps) {
  const [title, setTitle] = useState(editingObjective?.title || "")
  const [description, setDescription] = useState(editingObjective?.description || "")
  const [ownerType, setOwnerType] = useState<"team" | "individual">(editingObjective?.ownerType || "team")
  const [ownerId, setOwnerId] = useState(editingObjective?.ownerId || "")
  const [status, setStatus] = useState<Objective["status"]>(editingObjective?.status || "on-track")
  const [keyResults, setKeyResults] = useState<Omit<KeyResult, "id">[]>(
    editingObjective?.keyResults.map((kr) => ({
      title: kr.title,
      target: kr.target,
      current: kr.current,
      unit: kr.unit,
    })) || [{ title: "", target: 100, current: 0, unit: "%" }],
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      title,
      description,
      ownerType,
      ownerId,
      status,
      quarter: selectedQuarter,
      keyResults: keyResults.map((kr, i) => ({ ...kr, id: `kr-new-${i}` })),
    })
    resetForm()
    onClose()
  }

  const resetForm = () => {
    setTitle("")
    setDescription("")
    setOwnerType("team")
    setOwnerId("")
    setStatus("on-track")
    setKeyResults([{ title: "", target: 100, current: 0, unit: "%" }])
  }

  const addKeyResult = () => {
    setKeyResults([...keyResults, { title: "", target: 100, current: 0, unit: "%" }])
  }

  const removeKeyResult = (index: number) => {
    if (keyResults.length > 1) {
      setKeyResults(keyResults.filter((_, i) => i !== index))
    }
  }

  const updateKeyResult = (index: number, field: keyof Omit<KeyResult, "id">, value: string | number) => {
    const updated = [...keyResults]
    updated[index] = { ...updated[index], [field]: value }
    setKeyResults(updated)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingObjective ? "Edit Objective" : "Create New Objective"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Objective Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Improve Customer Satisfaction"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you want to achieve..."
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Owner Type</Label>
                <Select
                  value={ownerType}
                  onValueChange={(v: "team" | "individual") => {
                    setOwnerType(v)
                    setOwnerId("")
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="team">Team</SelectItem>
                    <SelectItem value="individual">Individual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Owner</Label>
                <Select value={ownerId} onValueChange={setOwnerId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner..." />
                  </SelectTrigger>
                  <SelectContent>
                    {ownerType === "team"
                      ? teams.map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            {t.name}
                          </SelectItem>
                        ))
                      : teamMembers.map((m) => (
                          <SelectItem key={m.id} value={m.id}>
                            {m.name}
                          </SelectItem>
                        ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v: Objective["status"]) => setStatus(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="on-track">On Track</SelectItem>
                  <SelectItem value="at-risk">At Risk</SelectItem>
                  <SelectItem value="behind">Behind</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base">Key Results</Label>
              <Button type="button" variant="outline" size="sm" onClick={addKeyResult}>
                <Plus className="w-4 h-4 mr-1" />
                Add KR
              </Button>
            </div>

            {keyResults.map((kr, index) => (
              <div key={index} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Key Result {index + 1}</span>
                  {keyResults.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => removeKeyResult(index)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  )}
                </div>
                <Input
                  value={kr.title}
                  onChange={(e) => updateKeyResult(index, "title", e.target.value)}
                  placeholder="e.g., Increase NPS score"
                  required
                />
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Target</Label>
                    <Input
                      type="number"
                      value={kr.target}
                      onChange={(e) => updateKeyResult(index, "target", Number.parseFloat(e.target.value) || 0)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Current</Label>
                    <Input
                      type="number"
                      value={kr.current}
                      onChange={(e) => updateKeyResult(index, "current", Number.parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Unit</Label>
                    <Input
                      value={kr.unit}
                      onChange={(e) => updateKeyResult(index, "unit", e.target.value)}
                      placeholder="%"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{editingObjective ? "Update" : "Create"} Objective</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
