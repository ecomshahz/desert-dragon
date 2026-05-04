import type { Metadata } from 'next'
import { Building2, FileText, Workflow, Truck, Layers, Network } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Hyperscale Wholesale',
  description:
    'Megawatt-scale capacity built to your spec. Wholesale leases from 1 MW to 50+ MW. Build-to-suit campuses on dedicated land. Custom power, custom networking, custom timelines.',
  path: '/solutions/hyperscale',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · Hyperscale Wholesale',
    title: (
      <>
        Megawatt-scale capacity.
        <br />
        <span className="sand-text">Built to your spec.</span>
      </>
    ),
    description:
      'Wholesale leases from 1 MW to 50+ MW. Build-to-suit campuses on dedicated land parcels. Custom power architectures and direct utility procurement. Priority access to immersion and DTC cooling pods.',
    primaryCta: { label: 'Engage Hyperscale Sales', href: '/contact?intent=hyperscale' },
    secondaryCta: { label: 'Capacity Calculator', href: '/calculator' },
  },
  intro: {
    eyebrow: 'The wholesale model',
    title: 'How we engage hyperscalers.',
    body: 'Hyperscale procurement is its own discipline. We engage the hyperscaler procurement community on the terms they expect: MW pricing, multi-year commitments, build-to-suit on dedicated land, customer-procured PPAs where appropriate, and sub-contracted construction with hyperscaler-controlled milestones. Our engineering bench is structured for the design workshops, RFP responses, and construction governance that wholesale customers run.',
    bullets: [
      'Lease structures from 1 MW powered shell through 50+ MW turnkey campus.',
      'Customer-controlled milestones with hyperscaler PMO integration.',
      'Customer-procured PPAs where the hyperscaler is the named offtaker.',
      'Custom networking — direct connect, MMR isolation, dedicated cross-connect halls.',
    ],
  },
  features: {
    eyebrow: 'The engagement model',
    title: 'How a hyperscale lease moves from RFP to live.',
    items: [
      { Icon: FileText, title: '1. RFP response', body: 'We respond to hyperscaler RFPs against your spec — power, density, timeline, redundancy, network. Two-week turnaround on standard RFPs.' },
      { Icon: Workflow, title: '2. Design workshop', body: 'Joint design workshop with your infrastructure architecture team. We align on shell design, MEP, network, security, and milestone gates.' },
      { Icon: FileText, title: '3. BTS agreement', body: 'Build-to-suit lease executed with milestone-tied progress payments and hyperscaler-controlled gate reviews.' },
      { Icon: Truck, title: '4. Construction', body: 'EPC executed against the BTS agreement. Hyperscaler PMO integrated into the construction governance.' },
      { Icon: Building2, title: '5. Commissioning', body: 'Tier III certification through Constructed Facility. Hyperscaler-witnessed commissioning. Hand-off ready for first power-on.' },
      { Icon: Layers, title: '6. Live operations', body: 'Customer-tier SLA, Finblade dashboards, and dedicated technical account management. Operational expansion handled under master agreement.' },
    ],
  },
  cards: {
    eyebrow: 'Lease structures',
    title: 'How wholesale customers engage us.',
    items: [
      { title: 'Powered shell', body: 'We deliver the shell, power, and basic mechanical infrastructure. You build out the white space to your standard. Best for hyperscalers with strong internal engineering.' },
      { title: 'Turnkey hall', body: 'We deliver the white space fully built out to your spec. Power, racks, cooling, network — ready for hardware install. Faster path to live.' },
      { title: 'Hyperscale campus', body: 'Multi-hall, multi-megawatt campus on dedicated land parcel. Customer-controlled site, custom security perimeter, custom utility relationship.' },
    ],
  },
  specs: {
    title: 'Wholesale · Engagement Profile',
    items: [
      { label: 'Lease size range', value: '1 MW — 50+ MW' },
      { label: 'Lease term', value: '7, 10, 15-year structures standard' },
      { label: 'Pricing model', value: 'MW/month, fixed or indexed' },
      { label: 'Build-to-suit lead time', value: '12–18 months greenfield, 4–8 months existing shell' },
      { label: 'Land control', value: 'Dedicated parcels available' },
      { label: 'PPA model', value: 'Operator-procured or customer-procured' },
      { label: 'Network', value: 'Carrier-neutral MMR + dedicated cross-connect halls' },
      { label: 'SLA', value: '99.982%+ uptime, customer-tier custom SLA available' },
    ],
  },
  quote: {
    text: "Hyperscalers don't buy data centers. They buy operating discipline at scale, and the engineering culture to integrate with their PMO. That's what we're built for.",
    name: 'Dan Scarbrough',
    title: 'Strategic Advisor — Hyperscale Strategy',
    initials: 'DS',
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
