import type { Metadata } from 'next'
import { Radio, Network, Cpu, Zap, MapPin, Shield } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Telecommunications',
  description:
    'Carrier-neutral colocation, MEC edge compute, and AI-fabric capacity for Saudi telecom operators (STC, Mobily, Zain, Go Telecom) and regional MNOs.',
  path: '/industries/telecommunications',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Telecommunications',
    title: (
      <>
        For the operators running
        <br />
        <span className="sand-text">the Kingdom&rsquo;s networks.</span>
      </>
    ),
    description:
      'Carrier-neutral core colocation, MEC edge compute for 5G use cases, and high-density GPU capacity for the AI workloads telco operators are now monetizing. Built for STC, Mobily, Zain, Go Telecom, and the regional MNO ecosystem.',
    primaryCta: { label: 'Discuss Telco Capacity', href: '/contact?intent=sales&industry=telco' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Telco operators are also AI operators now.',
    body: 'Carrier-neutral colocation, content-delivery aggregation, and MEC for 5G use cases were the playbook five years ago. The new layer is GPU-based AI workloads — generative network operations, agentic customer service, real-time fraud detection, network-slice optimization — that telco operators now run as core revenue products. We serve both layers: the traditional carrier colocation that has been our baseline since launch, and the AI-fabric capacity behind the workloads that telcos are now monetizing directly.',
    bullets: [
      'Carrier-neutral core colocation with diverse cross-connect ecosystem.',
      'MEC edge deployments at population centers across KSA.',
      'AI-fabric capacity for generative-AI products telcos are launching.',
      'Long-standing relationships with the Kingdom\'s major operators.',
    ],
  },
  features: {
    eyebrow: 'Telco capabilities',
    title: 'What we deliver to telco operators.',
    items: [
      { Icon: Network, title: 'Carrier-neutral core', body: 'Carrier-neutral colocation in our hyperscale facilities with the cross-connect ecosystem operators expect.' },
      { Icon: MapPin, title: 'Edge MEC', body: 'Pre-fabricated MEC deployments at regional aggregation points enabling low-latency 5G use cases.' },
      { Icon: Cpu, title: 'AI-fabric capacity', body: 'Up to 100 kW immersion racks for GPU-based AI workloads telcos are now monetizing as customer-facing products.' },
      { Icon: Radio, title: 'OSS/BSS colocation', body: 'Tier III colocation for operations support systems and business support systems with the uptime telco operators require.' },
      { Icon: Zap, title: 'Power flexibility', body: 'N+1 to 2N configurations to match the redundancy profile of different telco workload tiers.' },
      { Icon: Shield, title: 'Compliance', body: 'NCA cybersecurity framework alignment, lawful intercept readiness, and sector-specific compliance posture.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'How telco operators run with us.',
    items: [
      { title: 'Core colocation', body: "Carrier-neutral colocation for the operator's core network functions, peering points, and OSS/BSS systems." },
      { title: '5G MEC', body: 'Multi-access edge compute deployments at population centers enabling 5G applications: AR/VR, autonomous vehicles, industrial IoT.' },
      { title: 'AI services', body: 'GPU compute for generative-AI products: customer-service automation, network operations AI, fraud detection at scale.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
