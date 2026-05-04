import type { Metadata } from 'next'
import { Lock, ShieldCheck, Users, Eye, Network, FileCheck } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Sovereign Colocation',
  description:
    'Air-gapped suites. Saudi-cleared personnel. NCA cybersecurity framework alignment. Designed for the data that defines national capability.',
  path: '/solutions/sovereign',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · Sovereign Colocation',
    title: (
      <>
        Engineered for the workloads
        <br />
        <span className="sand-text">that cannot leave the Kingdom.</span>
      </>
    ),
    description:
      "Air-gapped suites. Saudi-cleared personnel. NCA cybersecurity framework alignment. Designed for the data that defines national capability.",
    primaryCta: { label: 'Schedule a Classified Briefing', href: '/contact?intent=sovereign' },
  },
  intro: {
    eyebrow: 'The sovereign envelope',
    title: 'Built for the data that cannot leave.',
    body: 'Sovereign workloads require more than colocation. They require an integrated security envelope — physical, logical, personnel, and network — that aligns with the Kingdom\'s regulatory frameworks (NCA cybersecurity framework, SAMA financial regulations, sector-specific classification regimes) and that meets the operating expectations of ministries, defense agencies, intelligence services, and the sovereign-tier enterprises that handle data of national consequence.',
    bullets: [
      'Air-gapped suites with no shared infrastructure to other tenants.',
      'Saudi-cleared operations personnel option for classified workloads.',
      'NCA cybersecurity framework and SAMA alignment built-in.',
      'Hardened physical perimeter — K-rated, biometric, anti-tailgating.',
    ],
  },
  features: {
    eyebrow: 'The security envelope',
    title: 'How sovereign colocation differs from standard colocation.',
    items: [
      { Icon: Lock, title: 'Physical isolation', body: 'Dedicated suites with no shared cabling, no shared power distribution, and no shared cooling loops with other tenants.' },
      { Icon: Users, title: 'Personnel clearance', body: 'Saudi-national operations staff option for classified workloads. Cleared escorts for vendor and visitor access.' },
      { Icon: ShieldCheck, title: 'Hardened perimeter', body: 'K-rated barriers, anti-tailgating mantraps, biometric access at multiple layers, and 24/7 SOC monitoring.' },
      { Icon: Eye, title: 'Surveillance', body: 'Comprehensive video coverage with sovereign-grade retention. Cleared SOC operators with classified-handling training.' },
      { Icon: Network, title: 'Network isolation', body: 'Dedicated, air-gapped network paths. No shared MMR cross-connects. Sovereign-grade DDoS and BGP isolation.' },
      { Icon: FileCheck, title: 'Compliance frameworks', body: 'NCA cybersecurity framework alignment. SAMA compliance. Sector-specific classification readiness.' },
    ],
  },
  cards: {
    eyebrow: 'Engagement model',
    title: 'How sovereign engagements run.',
    items: [
      { title: '1. Classified briefing', body: 'Initial conversation under appropriate confidentiality. We understand the workload sensitivity, classification, and operating model required.' },
      { title: '2. Joint security design', body: 'We design the security envelope jointly with the customer security architecture team. Specification covers physical, logical, network, personnel.' },
      { title: '3. Cleared deployment', body: 'Deployment executed by cleared engineering and operations team. Customer-witnessed commissioning. Hand-off to cleared steady-state operations.' },
    ],
  },
  specs: {
    title: 'Sovereign · Capability Profile',
    items: [
      { label: 'Suite isolation', value: 'Dedicated air-gapped suites' },
      { label: 'Personnel', value: 'Saudi-national operations option' },
      { label: 'Physical perimeter', value: 'K-rated, biometric, anti-tailgating' },
      { label: 'Network isolation', value: 'Dedicated cabling, isolated MMR egress' },
      { label: 'Power', value: '2N standard for sovereign tier' },
      { label: 'Compliance', value: 'NCA, SAMA, sector classification regimes' },
      { label: 'Audit', value: 'Customer-witnessed quarterly audits' },
      { label: 'Engagement', value: 'By direct conversation only' },
    ],
  },
  quote: {
    text: "Sovereign workloads have requirements that the standard colocation playbook cannot meet. We built a separate operating tier — physical, personnel, network, and audit — for the customers running them.",
    name: 'Dr. Kholood AlNutaifi',
    title: 'Strategic Advisor — Sovereign AI',
    initials: 'KA',
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
