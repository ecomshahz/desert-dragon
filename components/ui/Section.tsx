import { cn } from '@/lib/utils'
import { Container } from './Container'
import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  bleed?: boolean
  tone?: 'obsidian' | 'midnight' | 'graphite'
}

export function Section({ children, className, id, bleed, tone = 'obsidian' }: SectionProps) {
  const tones = {
    obsidian: 'bg-obsidian',
    midnight: 'bg-midnight',
    graphite: 'bg-midnight',
  }
  return (
    <section id={id} className={cn('relative py-20 sm:py-28 lg:py-32', tones[tone], className)}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto text-center' : '', 'max-w-3xl', className)}>
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 className="font-display text-h2 text-bone gradient-text">{title}</h2>
      {description && <p className="mt-6 text-body-lg text-mist">{description}</p>}
    </div>
  )
}
