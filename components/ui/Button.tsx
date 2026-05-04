import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  withArrow?: boolean
  children: ReactNode
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-sand text-white hover:bg-amber active:bg-amber/90 rounded-md shadow-[0_8px_24px_-8px_rgba(0,85,28,0.4)]',
  secondary:
    'bg-transparent text-bone border border-steel hover:border-sand hover:text-sand rounded-md',
  ghost: 'bg-transparent text-mist hover:text-bone rounded-md',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-body-sm',
  md: 'h-11 px-5 text-body',
  lg: 'h-14 px-7 text-body-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  withArrow,
  children,
  className,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  )
}

interface LinkButtonProps extends BaseProps {
  href: string
  external?: boolean
}

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  withArrow,
  children,
  className,
  external,
}: LinkButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {withArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Link>
  )
}
