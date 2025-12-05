interface StatsOverviewProps {
  total: number
  avgProgress: number
  onTrack: number
}

export function StatsOverview({ total, avgProgress, onTrack }: StatsOverviewProps) {
  return (
    <div className="p-4 border-b border-border/50">
      <div className="grid grid-cols-2 gap-2">
        <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
          <p className="text-2xl font-bold text-foreground">{avgProgress}%</p>
          <p className="text-xs text-muted-foreground">Avg Progress</p>
        </div>
        <div className="p-3 rounded-xl bg-gradient-to-br from-success/20 to-success/5 border border-success/20">
          <p className="text-2xl font-bold text-foreground">{onTrack}</p>
          <p className="text-xs text-muted-foreground">On Track</p>
        </div>
      </div>
    </div>
  )
}

