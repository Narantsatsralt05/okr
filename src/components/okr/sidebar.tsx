"use client"

import { cn } from "@/lib/utils"
import { LayoutDashboard, Target, Users, User, Settings, ChevronDown, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { quarters } from "@/lib/okr-data"

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
  selectedQuarter: string
  onQuarterChange: (quarter: string) => void
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "team-okrs", label: "Team OKRs", icon: Users },
  { id: "individual-okrs", label: "Individual OKRs", icon: User },
  { id: "all-objectives", label: "All Objectives", icon: Target },
]

export function Sidebar({ activeView, onViewChange, selectedQuarter, onQuarterChange }: SidebarProps) {
  const currentQuarter = quarters.find((q) => q.id === selectedQuarter)

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-full">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Target className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-foreground">OKR Manager</h1>
            <p className="text-xs text-muted-foreground">Goals & Results</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between bg-transparent">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {currentQuarter?.label}
              </span>
              <ChevronDown className="w-4 h-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {quarters.map((quarter) => (
              <DropdownMenuItem
                key={quarter.id}
                onClick={() => onQuarterChange(quarter.id)}
                className={cn(selectedQuarter === quarter.id && "bg-accent")}
              >
                {quarter.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                activeView === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  )
}
