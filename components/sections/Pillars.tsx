import Link from 'next/link'
import { Shield, Cpu, BadgeCheck, ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const pillars = [
  {
    icon: Shield,
    title: 'Sovereign by design',
    body:
      '$2.5B committed. Saudi-owned. Vision 2030 aligned. Engineered for KSA’s regulatory, security, and energy environment from day one.',
    href: '/company/about',
    cta: 'How we’re built',
  },
  {
    icon: Cpu,
    title: 'Built for the GPU era',
    body:
      'Tier III-certified immersion and direct-to-chip cooling supporting 100 kW racks. The first AI-native data center platform in the Kingdom.',
    href: '/platform/immersion-cooling',
    cta: 'See the platform',
  },
  {
    icon: BadgeCheck,
    title: 'Operationally certified',
    body:
      'Uptime Institute Tier III across Design, Construction, and Operations. Run by a bench with 150+ combined years in global hyperscale.',
    href: '/company/leadership',
    cta: 'Meet the bench',
  },
]

export function Pillars() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why Desert Dragon"
        title="Three reasons hyperscalers and sovereigns choose us."
        description="Every operator says they're different. Here's what is actually different about us — and why it matters when you're committing serious capacity."
      />
      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon
          return (
            <Reveal key={pillar.title} delay={i * 0.1}>
              <div className="card-highlight group relative h-full rounded-lg border border-steel bg-midnight p-8 transition-all duration-300 hover:border-sand/40 hover:bg-graphite">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-steel bg-obsidian text-sand">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-display text-h4 text-bone">{pillar.title}</h3>
                <p className="mt-4 text-body text-mist">{pillar.body}</p>
                <Link
                  href={pillar.href}
                  className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand transition-colors hover:text-amber"
                >
                  {pillar.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
