import type { Metadata } from 'next'
import { MapPin, Globe, Zap, Network, Truck, Cpu } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Edge Deployments',
  description:
    'Micro-data center deployments at the Kingdom\'s regional population centers. Latency optimization for content delivery, regional inference, and last-mile telco workloads.',
  path: '/solutions/edge',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · Edge Deployments',
    title: (
      <>
        Compute closer to
        <br />
        <span className="sand-text">where the request is made.</span>
      </>
    ),
    description:
      'Micro-data center deployments at regional population centers. Latency optimization for content delivery, AI inference, and telco edge workloads — all backed by the same operating standard as the core facility.',
    primaryCta: { label: 'Discuss an Edge Deployment', href: '/contact?intent=sales&product=edge' },
  },
  intro: {
    eyebrow: 'The model',
    title: 'Edge with operating discipline.',
    body: "Edge deployments fail when they're treated as second-class infrastructure. Our edge sites are engineered to the same operating standard as our core facilities — the same monitoring, the same SLA, the same security envelope — at a smaller scale and a different latency profile. We deploy in 250 kW to 2 MW increments at strategic regional locations across the Kingdom, with the same Finblade observability stack and the same 24/7 NOC coverage as our hyperscale facilities.",
    bullets: [
      'Deployments from 250 kW to 2 MW per site.',
      'Same operating discipline as the core: Finblade, NOC, SLA, certification path.',
      'Latency-optimized to regional population centers across KSA.',
      'Carrier-rich edge: telco and CDN partner ecosystems.',
    ],
  },
  features: {
    eyebrow: 'Edge capabilities',
    title: 'What an edge deployment looks like.',
    items: [
      { Icon: MapPin, title: 'Strategic locations', body: 'Riyadh, Jeddah, Dammam, NEOM, Madinah, Mecca — colocation at population centers and key telco aggregation points.' },
      { Icon: Cpu, title: 'AI inference at edge', body: 'GPU edge nodes for low-latency inference on regional workloads. H100 and L40S configurations available.' },
      { Icon: Globe, title: 'CDN aggregation', body: 'Cache origin and tier-2 deployments for major CDN operators serving the GCC.' },
      { Icon: Zap, title: 'Telco edge', body: 'MEC (Multi-access Edge Computing) deployments for telco partners enabling 5G use cases.' },
      { Icon: Network, title: 'Backhaul to core', body: 'Diverse, low-latency paths back to our hyperscale facilities for hybrid edge-core deployments.' },
      { Icon: Truck, title: 'Modular deployment', body: 'Pre-fabricated modular edge units that deploy in under 90 days from site selection.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'Where edge actually pays off.',
    items: [
      { title: 'Regional AI inference', body: 'Real-time inference workloads where the round-trip to the core facility adds unacceptable latency.' },
      { title: 'Content delivery', body: 'Tier-2 CDN aggregation closer to regional users. Lower transit cost, better regional experience.' },
      { title: 'Telco edge / 5G', body: 'MEC deployments enabling 5G applications — autonomous vehicles, AR/VR, industrial IoT — where milliseconds matter.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
