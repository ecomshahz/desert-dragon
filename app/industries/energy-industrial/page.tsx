import type { Metadata } from 'next'
import { Zap, Activity, Cpu, Database, Network, Shield } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Energy & Industrial',
  description:
    'High-density compute and OT-aligned colocation for Saudi energy operators, industrial digital twins, and SCADA workloads. Built for the operating reality of critical national infrastructure.',
  path: '/industries/energy-industrial',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Energy & Industrial',
    title: (
      <>
        For the operators running
        <br />
        <span className="sand-text">critical national infrastructure.</span>
      </>
    ),
    description:
      "High-density compute for reservoir simulation, industrial digital twins, and seismic processing. OT-aligned colocation for SCADA and process-control workloads. Built for the operating reality of the Kingdom's energy and industrial sectors.",
    primaryCta: { label: 'Discuss Industrial Capacity', href: '/contact?intent=sales&industry=energy' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Energy workloads stress data centers the way energy assets stress everything.',
    body: 'Reservoir simulation for upstream operations, seismic processing, refinery digital twins, and the OT-side data flowing from SCADA and process control all live on the same infrastructure backbone — and all push the data center harder than commercial workloads typically do. Add the criticality profile of national energy infrastructure and the audit posture that regulators expect, and the operating bar moves up another level.',
    bullets: [
      'Up to 100 kW immersion racks for HPC simulation and seismic workloads.',
      'OT-aligned colocation with industrial-grade isolation from IT-side networks.',
      'Tier III uptime with 2N options for systems supporting national infrastructure.',
      'Sovereign-grade access controls available for operators handling sensitive operational data.',
    ],
  },
  features: {
    eyebrow: 'Energy capabilities',
    title: 'What we deliver to energy operators.',
    items: [
      { Icon: Cpu, title: 'HPC compute density', body: 'Up to 100 kW immersion racks for reservoir simulation, seismic processing, and refinery-scale digital twins.' },
      { Icon: Activity, title: 'OT-aligned colocation', body: 'Industrial-grade isolation between OT and IT environments. Compliance with industrial cybersecurity frameworks.' },
      { Icon: Zap, title: '2N power for critical systems', body: 'Fully duplicated power for systems supporting national energy infrastructure where downtime carries operational consequence.' },
      { Icon: Database, title: 'Long-term seismic archive', body: 'Compliance-grade long-term retention for seismic and reservoir data. Tape-grade economics with disk-grade access.' },
      { Icon: Network, title: 'Field-to-core networking', body: 'Diverse, low-latency paths from field operations and refinery sites back to core compute. MPLS and dedicated fiber options.' },
      { Icon: Shield, title: 'Sovereign access tier', body: 'Sovereign-grade access controls available for operators handling sensitive operational data. Saudi-cleared operations option.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'How energy and industrial customers run with us.',
    items: [
      { title: 'Reservoir simulation', body: 'High-density HPC compute for reservoir modeling, history matching, and production forecasting.' },
      { title: 'Seismic processing', body: 'Dense GPU compute for full-waveform inversion and seismic imaging workflows. PB-scale data ingestion.' },
      { title: 'Industrial digital twins', body: 'Real-time digital twin compute for refineries, petrochemical plants, and large industrial sites.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
