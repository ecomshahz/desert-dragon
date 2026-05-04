import type { Metadata } from 'next'
import { Server, Network, Wrench, Shield, FileCheck, Workflow } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Enterprise Colocation',
  description:
    'Enterprise colocation engineered to a Tier III standard. Cabinet, cage, and suite options. Cross-connect ecosystem, remote hands, SAMA and ISO 27001 compliant.',
  path: '/solutions/colocation',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · Enterprise Colocation',
    title: (
      <>
        Enterprise colocation,
        <br />
        <span className="sand-text">engineered to a Tier III standard.</span>
      </>
    ),
    description:
      "For Saudi enterprises that need the operating discipline of a hyperscaler-grade facility without the wholesale lease commitment. Cabinet to cage to suite, with the cross-connect ecosystem that matters in the Kingdom.",
    primaryCta: { label: 'Reserve Cabinet Capacity', href: '/contact?intent=sales&product=colo' },
    secondaryCta: { label: 'Schedule a Site Tour', href: '/contact?intent=tour' },
  },
  intro: {
    eyebrow: 'The offering',
    title: 'Cabinet to cage to suite.',
    body: 'Most enterprise teams in the Kingdom have either built and operated a basement data center for a decade, or have been quietly subscribing to a colocation contract that has not aged well. We offer the alternative: a Tier III Constructed Facility with the operating discipline of a hyperscaler, the cross-connect ecosystem that connects you to every relevant carrier and cloud, and contract structures from single cabinets through dedicated suites.',
    bullets: [
      'Cabinet, half-cabinet, cage, and suite contracts.',
      'Power delivered as 5–10 kW standard, with 20 kW high-density available.',
      'Cross-connect ecosystem to STC, Mobily, Zain, Go Telecom, AWS, Azure, Oracle.',
      'Remote hands and smart hands — tickets resolved within four hours.',
    ],
  },
  features: {
    eyebrow: 'What\'s included',
    title: 'The enterprise colo stack.',
    items: [
      { Icon: Server, title: 'Cabinet, cage, suite', body: 'Standard cabinet, custom cage, and dedicated suite options. Power densities from 5 kW (standard) to 20 kW (high-density).' },
      { Icon: Network, title: 'Cross-connect ecosystem', body: 'Direct cross-connects to all major Saudi carriers, regional ISPs, AWS Direct Connect, Azure ExpressRoute, Oracle FastConnect.' },
      { Icon: Wrench, title: 'Remote & smart hands', body: 'Standard remote hands at no charge for basic tasks. Smart hands tickets resolved within four hours. Onsite engineering available.' },
      { Icon: Shield, title: 'Physical security', body: 'Multi-factor access at perimeter, hall, and cage. 24/7 SOC monitoring. Customer-witnessed audits available.' },
      { Icon: FileCheck, title: 'Compliance', body: 'SAMA-compliant, ISO 27001 certified, PCI-DSS-ready environments available. Customer audit support included.' },
      { Icon: Workflow, title: 'Migration support', body: 'White-glove migration support from existing on-premise or third-party facility. Engineering team that has done it 50+ times.' },
    ],
  },
  cards: {
    eyebrow: 'SLA structure',
    title: 'What we commit to.',
    items: [
      { title: 'Power SLA', body: '99.982% uptime committed at the rack PDU level. Service credits structured against actual outage duration, not handwavey averages.' },
      { title: 'Cooling SLA', body: 'Inlet air temperature held within ASHRAE A1 envelope 99.95% of operating hours. Real-time tenant access to thermal telemetry.' },
      { title: 'Cross-connect SLA', body: '99.99% availability on cross-connects, with same-day MAC support and 4-hour smart-hands turnaround on standard tickets.' },
    ],
  },
  specs: {
    title: 'Colocation · Engagement Profile',
    items: [
      { label: 'Contract sizes', value: 'Cabinet · half-cabinet · cage · suite' },
      { label: 'Power per cabinet', value: '5–10 kW standard, up to 20 kW high-density' },
      { label: 'Redundancy', value: 'N+1 standard, 2N optional' },
      { label: 'Network', value: 'Carrier-neutral MMR access' },
      { label: 'Remote hands', value: 'Included for basic tasks; smart hands billable' },
      { label: 'Compliance', value: 'SAMA, ISO 27001, PCI-DSS-ready' },
      { label: 'Term', value: 'Annual, 3-year, 5-year structures' },
      { label: 'Pricing', value: 'Per-kW + per-cabinet + cross-connect' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
