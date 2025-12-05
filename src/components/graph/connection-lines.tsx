"use client"

import { useState, useEffect } from "react"
import type { Objective } from "@/lib/okr-data"

interface ConnectionLinesProps {
  objectives: Objective[]
  zoom: number
  panOffset: { x: number; y: number }
}

export function ConnectionLines({ objectives, zoom, panOffset }: ConnectionLinesProps) {
  // Only render after client-side hydration to avoid SSR mismatch
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Create connections between related objectives
  const connections: { from: Objective; to: Objective }[] = []

  // Connect team objectives with their related individual objectives
  objectives.forEach((obj) => {
    if (obj.ownerType === "individual") {
      const teamObj = objectives.find((o) => o.ownerType === "team" && o.quarter === obj.quarter && o.position)
      if (teamObj && obj.position) {
        connections.push({ from: teamObj, to: obj })
      }
    }
  })

  // Don't render until mounted to avoid hydration mismatch
  if (!isMounted) {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.4)" />
            <stop offset="100%" stopColor="rgba(6, 182, 212, 0.4)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    )
  }

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(139, 92, 246, 0.4)" />
          <stop offset="100%" stopColor="rgba(6, 182, 212, 0.4)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g
        transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${zoom})`}
        className="transition-transform duration-100"
      >
        {connections.map((conn, index) => {
          if (!conn.from.position || !conn.to.position) return null

          const fromX = conn.from.position.x + 160
          const fromY = conn.from.position.y + 100
          const toX = conn.to.position.x
          const toY = conn.to.position.y + 60

          // Create a curved path
          const midX = (fromX + toX) / 2
          const controlY1 = fromY
          const controlY2 = toY

          return (
            <g key={index}>
              {/* Glow effect */}
              <path
                d={`M ${fromX} ${fromY} C ${midX} ${controlY1}, ${midX} ${controlY2}, ${toX} ${toY}`}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                opacity="0.3"
                filter="url(#glow)"
              />
              {/* Main line */}
              <path
                d={`M ${fromX} ${fromY} C ${midX} ${controlY1}, ${midX} ${controlY2}, ${toX} ${toY}`}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="8 4"
                className="animate-flow"
              />
              {/* End dot */}
              <circle cx={toX} cy={toY} r="4" fill="rgba(6, 182, 212, 0.6)" className="animate-pulse-glow" />
            </g>
          )
        })}
      </g>
    </svg>
  )
}
