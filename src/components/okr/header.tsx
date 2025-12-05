"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Plus, Search } from "lucide-react"

interface HeaderProps {
  onAddObjective: () => void
}

export function Header({ onAddObjective }: HeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search objectives, key results..." className="pl-10 bg-muted/50 border-0" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={onAddObjective} size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Objective
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </Button>
        <Avatar className="w-8 h-8">
          <AvatarImage src="/professional-person.png" />
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
