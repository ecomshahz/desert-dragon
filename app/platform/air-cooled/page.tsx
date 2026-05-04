import type { Metadata } from 'next'
import { Wind, Thermometer, Building, Layers, ShieldCheck, Zap } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Air-Cooled Halls',
  description:
    'Hyperscale-grade air-cooled halls. Tier III Constructed Facility certified. Hot-aisle containment, free-air optimization, N+1 power. Build-to-suit available.',
  path: '/platform/air-cooled',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Platform · Air-Cooled Halls',
    title: (
      <>
        Hyperscale-grade air.
        <br />
        <span className="sand-text">Tier III certified.</span>
      </>
    ),
    description:
      'Turnkey air-cooled halls engineered for hyperscaler standards: hot-aisle containment, free-air economization where viable, N+1 power, and the operational excellence of a Tier III Constructed Facility.',
    primaryCta: { label: 'Reserve Hall Capacity', href: '/contact?intent=sales&product=air' },
    secondaryCta: { label: 'Wholesale Inquiry', href: '/solutions/hyperscale' },
    image: '/images/facility-air.svg',
    imageAlt: 'Air-cooled hall with rows of contained racks',
  },
  intro: {
    eyebrow: 'The design philosophy',
    title: 'Built for the workloads air still serves best.',
    body: "Not every workload needs liquid. Web-tier compute, storage, low-density enterprise applications, and traditional cloud regions remain best served by mature air-cooled architectures. We've built our air halls to a hyperscale specification — the same engineering rigor and operating discipline as our liquid platforms, applied to the workloads that don't need them.",
    bullets: [
      'Cold-aisle containment by default. Hot-aisle containment available.',
      'Free-air economization on a seasonal basis where ambient permits.',
      'Engineered for 8–20 kW racks across the production footprint.',
      'Build-to-suit hall configuration for hyperscale wholesale customers.',
    ],
  },
  specs: {
    title: 'Air-Cooled · Production Specs',
    items: [
      { label: 'Rack density', value: '8 kW (standard) · up to 20 kW (high-density)' },
      { label: 'Annualized PUE', value: '1.30 target, < 1.35 sustained' },
      { label: 'Cooling architecture', value: 'CRAH-fed cold aisle, hot-aisle containment' },
      { label: 'Free-air economization', value: 'Seasonal, where ambient permits' },
      { label: 'Power architecture', value: 'N+1 standard, 2N available' },
      { label: 'Hall sizes', value: '1 MW, 5 MW, 10 MW + build-to-suit' },
      { label: 'Certifications', value: 'Uptime Tier III Constructed Facility, ASHRAE TC 9.9' },
      { label: 'Deployment lead time', value: '8–14 weeks per hall (existing shell)' },
    ],
  },
  features: {
    eyebrow: 'Hall architecture',
    title: 'The air-cooled stack.',
    items: [
      { Icon: Wind, title: 'CRAH-fed cold aisle', body: 'Computer-room air handlers feed conditioned air into a contained cold aisle at controlled temperature and humidity.' },
      { Icon: Layers, title: 'Hot-aisle containment', body: 'Physical containment isolates exhaust air, preventing recirculation and improving thermal efficiency.' },
      { Icon: Thermometer, title: 'Free-air economization', body: 'Seasonal use of outside air to reduce mechanical cooling load when ambient conditions permit.' },
      { Icon: Zap, title: 'N+1 to 2N power', body: 'Configurable redundancy from Tier III standard N+1 through fully duplicated 2N power paths.' },
      { Icon: ShieldCheck, title: 'Fire suppression', body: 'Pre-action sprinkler with VESDA detection. Inert gas options for sensitive workloads.' },
      { Icon: Building, title: 'Build-to-suit', body: 'Custom hall configuration for hyperscale wholesale customers — power, layout, network, security to spec.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'Where air is the right answer.',
    items: [
      { title: 'Hyperscale wholesale halls', body: 'Build-to-suit halls for hyperscaler customers landing cloud regions in the Kingdom.', href: '/solutions/hyperscale' },
      { title: 'Enterprise colocation', body: 'Cabinet, cage, and suite colocation for enterprise estates that don\'t need liquid.', href: '/solutions/colocation' },
      { title: 'Storage and web tier', body: 'Storage clusters, web-tier compute, and other moderate-density workloads.', href: '/solutions/colocation' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
