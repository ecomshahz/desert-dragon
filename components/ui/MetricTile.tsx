import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface MetricTileProps {
  value: string
  label: string
  unit?: string
  pulse?: boolean
  icon?: ReactNode
  className?: string
}

export function MetricTile({ value, label, unit, pulse, icon, className }: MetricTileProps) {
  return (
    <div className={cn('rounded-md border border-steel bg-midnight p-6', className)}>
      <div className="flex items-center gap-3">
        {pulse && <span className="pulse-dot" aria-hidden="true" />}
        {icon && <span className="text-sand">{icon}</span>}
        <span className="text-caption uppercase text-mist">{label}</span>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-h3 text-bone">{value}</span>
        {unit && <span className="text-body-sm text-mist">{unit}</span>}
      </div>
    </div>
  )
}
