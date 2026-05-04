'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Droplet, Snowflake, Wind } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'
import { Reveal } from '@/components/ui/Reveal'

interface Platform {
  id: string
  label: string
  Icon: typeof Droplet
  title: string
  description: string
  specs: { label: string; value: string }[]
  href: string
  image: string
}

const platforms: Platform[] = [
  {
    id: 'immersion',
    label: 'Immersion',
    Icon: Droplet,
    title: 'Single-phase dielectric immersion.',
    description:
      "Compute hardware fully submerged in non-conductive thermal fluid. Eliminates fans, hot spots, and the thermal throttling that caps GPU performance. Engineered for the racks the air-cooled world can't touch.",
    specs: [
      { label: 'Rack density', value: 'Up to 100 kW' },
      { label: 'Annualized PUE', value: '1.05–1.08' },
      { label: 'Water consumption', value: 'Zero' },
    ],
    href: '/platform/immersion-cooling',
    image: '/images/facility-immersion.svg',
  },
  {
    id: 'dtc',
    label: 'Direct-to-Chip',
    Icon: Snowflake,
    title: 'Cold-plate liquid where it matters.',
    description:
      'Liquid coolant routed directly to processor cold plates while the rest of the rack stays familiar. The pragmatic path to 80 kW racks with the operational continuity of traditional architectures.',
    specs: [
      { label: 'Rack density', value: 'Up to 80 kW' },
      { label: 'Annualized PUE', value: '1.10–1.15' },
      { label: 'Deployment speed', value: 'Faster than immersion' },
    ],
    href: '/platform/direct-to-chip',
    image: '/images/facility-dtc.svg',
  },
  {
    id: 'air',
    label: 'Air-Cooled',
    Icon: Wind,
    title: 'Hyperscale-grade air. Tier III certified.',
    description:
      'Turnkey air-cooled halls engineered to hyperscaler standards: hot-aisle containment, free-air economization where viable, N+1 power, and the operational excellence of a Tier III Constructed Facility.',
    specs: [
      { label: 'Rack density', value: '8–20 kW' },
      { label: 'Target PUE', value: '1.30' },
      { label: 'Build-to-suit', value: 'Available' },
    ],
    href: '/platform/air-cooled',
    image: '/images/facility-air.svg',
  },
]

function PanelContent({ platform }: { platform: Platform }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <div className="flex items-center gap-3 text-sand">
          <platform.Icon className="h-5 w-5" strokeWidth={1.5} />
          <span className="text-caption uppercase">{platform.label}</span>
        </div>
        <h3 className="mt-5 font-display text-h3 text-bone">{platform.title}</h3>
        <p className="mt-5 text-body-lg text-mist">{platform.description}</p>
        <div className="mt-8 grid grid-cols-3 gap-4">
          {platform.specs.map((spec) => (
            <div key={spec.label} className="rounded-md border border-steel bg-midnight p-4">
              <div className="text-caption uppercase text-mist">{spec.label}</div>
              <div className="mt-2 font-display text-body-lg text-sand">{spec.value}</div>
            </div>
          ))}
        </div>
        <Link
          href={platform.href}
          className="mt-10 inline-flex items-center gap-2 text-body font-medium text-sand transition-colors hover:text-amber"
        >
          Explore the {platform.label.toLowerCase()} architecture
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-steel">
        <Image
          src={platform.image}
          alt={`${platform.label} cooling architecture illustration`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        {/* TODO: Replace with production photography */}
      </div>
    </div>
  )
}

export function PlatformShowcase() {
  const tabs = platforms.map((p) => ({
    id: p.id,
    label: p.label,
    content: <PanelContent platform={p} />,
  }))

  return (
    <Section tone="midnight">
      <SectionHeading
        eyebrow="The platform"
        title="Three cooling architectures. One platform."
        description="Choose the thermal envelope that matches your workload — or blend all three in a single deployment."
      />
      <Reveal>
        <div className="mt-12">
          <Tabs tabs={tabs} ariaLabel="Cooling architectures" />
        </div>
      </Reveal>
    </Section>
  )
}
