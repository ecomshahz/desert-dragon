import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  visual?: ReactNode
}

export function PageHero({ eyebrow, title, description, primaryCta, secondaryCta, visual }: PageHeroProps) {
  return (
    <section className="grain relative isolate overflow-hidden border-b border-steel pt-32 sm:pt-40 lg:pt-44">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,85,28,0.06),transparent_60%)]"
        aria-hidden="true"
      />
      <Container className="relative pb-20 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={visual ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {eyebrow && <Badge tone="sand">{eyebrow}</Badge>}
            <h1 className="mt-6 font-display text-[40px] leading-[1.05] text-bone sm:text-[56px] lg:text-[72px]">
              {title}
            </h1>
            <p className="mt-7 max-w-prose text-body-lg text-mist">{description}</p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-sand px-6 py-3.5 text-body font-medium text-white shadow-[0_8px_24px_-8px_rgba(0,85,28,0.4)] transition-colors hover:bg-amber"
                  >
                    {primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-steel bg-obsidian px-6 py-3.5 text-body font-medium text-bone transition-colors hover:border-sand hover:text-sand"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>
          {visual && <div className="lg:col-span-5">{visual}</div>}
        </div>
      </Container>
    </section>
  )
}
