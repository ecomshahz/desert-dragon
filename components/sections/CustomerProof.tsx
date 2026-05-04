import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const customerLogos = [
  { name: 'Meeza', text: 'MEEZA' },
  { name: 'Hoshan', text: 'HOSHAN' },
  { name: 'Go Telecom', text: 'GO' },
  { name: 'Tuwaiq', text: 'TUWAIQ' },
  { name: 'Life Shield', text: 'LIFE·SHIELD' },
  { name: 'XDS', text: 'XDS' },
]

const cases = [
  {
    image: '/images/case-study-1.svg',
    eyebrow: 'Telecommunications',
    title: 'How a regional telco deployed 12 MW of AI-ready capacity in 90 days.',
    metrics: [
      { label: 'Megawatts delivered', value: '12 MW' },
      { label: 'From contract to live', value: '90 days' },
      { label: 'Rack density supported', value: '65 kW' },
    ],
    href: '/insights/inside-our-187-mw-buildout',
  },
  {
    image: '/images/case-study-2.svg',
    eyebrow: 'Sovereign client',
    title: "A government client's path to domestic GPU compute capability.",
    metrics: [
      { label: 'Compute capability', value: '256 H100' },
      { label: 'Data residency', value: '100% KSA' },
      { label: 'Time to first job', value: '< 6 weeks' },
    ],
    href: '/insights/sovereign-ai-data-residency-ksa',
  },
  {
    image: '/images/case-study-3.svg',
    eyebrow: 'Enterprise migration',
    title: 'Migrating 5,000 servers to immersion cooling — without a minute of downtime.',
    metrics: [
      { label: 'Servers migrated', value: '5,000+' },
      { label: 'Customer downtime', value: '0 min' },
      { label: 'Power footprint reduced', value: '−42%' },
    ],
    href: '/insights/hot-aisle-to-liquid-retrofit-playbook',
  },
]

export function CustomerProof() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Proof of operation"
        title="Trusted by the operators building Saudi Arabia's digital future."
        description="Live customers spanning telecommunications, sovereign clients, and the largest enterprise IT estates in the Kingdom."
      />

      {/* Logos */}
      <Reveal>
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-steel bg-steel sm:grid-cols-3 lg:grid-cols-6">
          {customerLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex h-24 items-center justify-center bg-obsidian px-6 transition-colors hover:bg-midnight"
              aria-label={logo.name}
            >
              {/* TODO: Replace placeholder logotype with actual brand logo */}
              <span className="font-display text-body-lg font-semibold tracking-[0.2em] text-mist">{logo.text}</span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Case studies */}
      <div className="mt-20 grid gap-6 lg:grid-cols-3">
        {cases.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <Link
              href={c.href}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-steel bg-midnight transition-colors hover:border-sand/40 hover:bg-graphite"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-steel">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                {/* TODO: Replace with production case study photography */}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-caption uppercase text-sand">{c.eyebrow}</span>
                <h3 className="mt-3 font-display text-h4 text-bone">{c.title}</h3>
                <div className="mt-6 grid grid-cols-3 gap-4 border-y border-steel py-5">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-body-lg text-sand">{m.value}</div>
                      <div className="mt-1 text-caption text-mist">{m.label}</div>
                    </div>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand">
                  Read case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
