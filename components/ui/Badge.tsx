import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
  tone?: 'sand' | 'mist' | 'emerald'
}

export function Badge({ children, className, tone = 'mist' }: BadgeProps) {
  const tones = {
    sand: 'border-sand/30 text-sand bg-sand/[0.06]',
    mist: 'border-steel text-mist bg-midnight',
    emerald: 'border-emerald/30 text-emerald bg-emerald/[0.06]',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-caption font-semibold uppercase',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
