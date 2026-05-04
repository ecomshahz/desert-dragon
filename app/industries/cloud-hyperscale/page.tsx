import type { Metadata } from 'next'
import { Cloud, Server, Network, Workflow, FileText, Shield } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Cloud & Hyperscale',
  description:
    'Wholesale capacity for AWS, Azure, Google, Oracle, Alibaba and global cloud operators landing or expanding in the Kingdom of Saudi Arabia.',
  path: '/industries/cloud-hyperscale',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Cloud & Hyperscale',
    title: (
      <>
        For the operators
        <br />
        <span className="sand-text">landing the Kingdom.</span>
      </>
    ),
    description:
      'Build-to-suit campuses, customer-procured PPAs, and the engineering culture to integrate with hyperscaler PMOs. Serving AWS, Azure, Google, Oracle, Alibaba, and the next wave of cloud operators entering KSA.',
    primaryCta: { label: 'Engage Hyperscale Sales', href: '/contact?intent=hyperscale' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Saudi Arabia is the next hyperscale frontier — and the timeline is tight.',
    body: 'Every major hyperscaler is now committing public capacity targets in the Kingdom. The Vision 2030 timeline for sovereign cloud regions, the demand profile of regional AI initiatives, and the compute commitments behind HUMAIN, NEOM, and other anchor programs are pulling forward what would otherwise be a five-year buildout into a two-year race. The constraint, repeatedly, is colocation capacity engineered to hyperscaler standards. That is the gap we exist to close.',
    bullets: [
      'Sovereign cloud region commitments are accelerating ahead of internal capacity plans.',
      'Customer-procured PPAs require operators with the engineering bench to execute them.',
      'Build-to-suit campuses require land control, permitting expertise, and EPC capability — all of which the hyperscaler procurement playbook expects from the local partner.',
    ],
  },
  features: {
    eyebrow: 'How we serve hyperscalers',
    title: 'The capabilities that matter on RFP day.',
    items: [
      { Icon: Cloud, title: 'Sovereign cloud region delivery', body: 'Build-to-suit campuses for hyperscaler sovereign cloud regions, with KSA data residency and customer-controlled security perimeter.' },
      { Icon: Server, title: 'AI region capacity', body: 'Immersion and DTC capacity engineered for the GPU densities behind hyperscaler AI region launches.' },
      { Icon: Network, title: 'Carrier-neutral MMR', body: 'On-net cross-connects to all Saudi carriers plus dedicated cross-connect halls for hyperscaler internal fiber.' },
      { Icon: Workflow, title: 'PMO integration', body: 'Our engineering and program teams integrate directly into your construction PMO. Customer-controlled milestones.' },
      { Icon: FileText, title: 'PPA facilitation', body: 'Customer-procured PPAs structured with the hyperscaler as named offtaker. We facilitate; you control the contract.' },
      { Icon: Shield, title: 'Security perimeter', body: 'Dedicated land parcels, customer-controlled physical security, and Saudi-cleared operations options.' },
    ],
  },
  cards: {
    eyebrow: 'Engagement model',
    title: 'How a typical hyperscale engagement runs.',
    items: [
      { title: 'RFP response', body: 'Two-week turnaround on standard RFPs. Detailed engineering response with land options, power, network, security, and construction sequencing.' },
      { title: 'Joint design + BTS', body: 'Joint design workshop with your infrastructure team. Build-to-suit lease executed with milestone-tied progress payments and customer-controlled gate reviews.' },
      { title: 'Live delivery', body: 'Customer-witnessed commissioning. Tier III certification through Constructed Facility. Hand-off ready for first power-on, with operations integrated into your existing tooling.' },
    ],
  },
  specs: {
    title: 'Hyperscale Engagement · Capability Profile',
    items: [
      { label: 'Lease size range', value: '5 MW — 50+ MW per campus' },
      { label: 'Lease term', value: '10–15 years standard' },
      { label: 'Build-to-suit lead time', value: '12–18 months greenfield' },
      { label: 'Land control', value: 'Dedicated parcels available' },
      { label: 'PPA model', value: 'Customer-procured supported' },
      { label: 'Network', value: 'Dedicated cross-connect halls' },
      { label: 'Compliance', value: 'NCA, SAMA, Vision 2030 frameworks' },
      { label: 'SLA', value: 'Hyperscaler-tier custom available' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
