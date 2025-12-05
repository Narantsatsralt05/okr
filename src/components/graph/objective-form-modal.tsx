"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type Objective, type KeyResult, teams, teamMembers } from "@/lib/okr-data"

interface ObjectiveFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (objective: Omit<Objective, "id">) => void
  editingObjective: Objective | null
  selectedQuarter: string
}

export function ObjectiveFormModal({
  open,
  onClose,
  onSubmit,
  editingObjective,
  selectedQuarter,
}: ObjectiveFormModalProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [ownerType, setOwnerType] = useState<"team" | "individual">("team")
  const [ownerId, setOwnerId] = useState("")
  const [status, setStatus] = useState<"on-track" | "at-risk" | "behind">("on-track")
  const [keyResults, setKeyResults] = useState<Omit<KeyResult, "id">[]>([
    { title: "", target: 100, current: 0, unit: "%" },
  ])

  useEffect(() => {
    if (editingObjective) {
      setTitle(editingObjective.title)
      setDescription(editingObjective.description)
      setOwnerType(editingObjective.ownerType)
      setOwnerId(editingObjective.ownerId)
      setStatus(editingObjective.status)
      setKeyResults(editingObjective.keyResults.map(({ id, ...rest }) => rest))
    } else {
      setTitle("")
      setDescription("")
      setOwnerType("team")
      setOwnerId("")
      setStatus("on-track")
      setKeyResults([{ title: "", target: 100, current: 0, unit: "%" }])
    }
  }, [editingObjective, open])

  const handleAddKeyResult = () => {
    setKeyResults([...keyResults, { title: "", target: 100, current: 0, unit: "%" }])
  }

  const handleRemoveKeyResult = (index: number) => {
    if (keyResults.length > 1) {
      setKeyResults(keyResults.filter((_, i) => i !== index))
    }
  }

  const handleKeyResultChange = (index: number, field: keyof Omit<KeyResult, "id">, value: string | number) => {
    setKeyResults(keyResults.map((kr, i) => (i === index ? { ...kr, [field]: value } : kr)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      title,
      description,
      ownerType,
      ownerId,
      quarter: selectedQuarter,
      status,
      keyResults: keyResults.map((kr, i) => ({
        ...kr,
        id: editingObjective?.keyResults[i]?.id || `kr-new-${Date.now()}-${i}`,
      })),
      position: editingObjective?.position || { x: Math.random() * 600 + 100, y: Math.random() * 400 + 80 },
    })
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl glass-card">
        <div className="sticky top-0 flex items-center justify-between p-4 border-b border-border/50 bg-card/90 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-foreground">
            {editingObjective ? "Edit Objective" : "Create Objective"}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Objective Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What do you want to achieve?"
                className="mt-1.5 bg-secondary/50"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the objective in detail"
                className="mt-1.5 bg-secondary/50 min-h-[80px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Owner Type</Label>
                <Select value={ownerType} onValueChange={(v: "team" | "individual") => setOwnerType(v)}>
                  <SelectTrigger className="mt-1.5 bg-secondary/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="team">Team</SelectItem>
                    <SelectItem value="individual">Individual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Owner</Label>
                <Select value={ownerId} onValueChange={setOwnerId}>
                  <SelectTrigger className="mt-1.5 bg-secondary/50">
                    <SelectValue placeholder="Select owner" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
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

            <div>
              <Label>Status</Label>
              <Select value={status} onValueChange={(v: typeof status) => setStatus(v)}>
                <SelectTrigger className="mt-1.5 bg-secondary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card">
                  <SelectItem value="on-track">On Track</SelectItem>
                  <SelectItem value="at-risk">At Risk</SelectItem>
                  <SelectItem value="behind">Behind</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Key Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Key Results</Label>
              <Button type="button" variant="outline" size="sm" onClick={handleAddKeyResult}>
                Add Key Result
              </Button>
            </div>

            {keyResults.map((kr, index) => (
              <div key={index} className="p-4 rounded-xl bg-secondary/30 border border-border/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Key Result {index + 1}</span>
                  {keyResults.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveKeyResult(index)}
                      className="text-destructive hover:text-destructive"
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <Input
                  value={kr.title}
                  onChange={(e) => handleKeyResultChange(index, "title", e.target.value)}
                  placeholder="Key result title"
                  className="bg-secondary/50"
                  required
                />
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs">Target</Label>
                    <Input
                      type="number"
                      value={kr.target}
                      onChange={(e) => handleKeyResultChange(index, "target", Number(e.target.value))}
                      className="mt-1 bg-secondary/50"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Current</Label>
                    <Input
                      type="number"
                      value={kr.current}
                      onChange={(e) => handleKeyResultChange(index, "current", Number(e.target.value))}
                      className="mt-1 bg-secondary/50"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Unit</Label>
                    <Input
                      value={kr.unit}
                      onChange={(e) => handleKeyResultChange(index, "unit", e.target.value)}
                      placeholder="%"
                      className="mt-1 bg-secondary/50"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {editingObjective ? "Update" : "Create"} Objective
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
