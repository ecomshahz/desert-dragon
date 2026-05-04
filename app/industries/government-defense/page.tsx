import type { Metadata } from 'next'
import { Lock, ShieldCheck, Users, FileCheck, Eye, Network } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Government & Defense',
  description:
    'Sovereign-grade colocation and AI compute for Saudi government entities, defense agencies, and the data programs that define national capability.',
  path: '/industries/government-defense',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Government & Defense',
    title: (
      <>
        For the data programs
        <br />
        <span className="sand-text">that define national capability.</span>
      </>
    ),
    description:
      "Air-gapped, Saudi-cleared, NCA-aligned. Designed for ministry, defense, and intelligence-community workloads that require the integrated security envelope sovereign tier demands.",
    primaryCta: { label: 'Schedule a Classified Briefing', href: '/contact?intent=sovereign' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Sovereign workloads have requirements colocation operators rarely understand.',
    body: 'Government and defense workloads operate in a different regulatory and security envelope than commercial cloud. Personnel clearance, physical isolation, supply-chain integrity, classified handling procedures, and audit governance all require an operator who can speak the language of your security architecture team — and operate under it. Our sovereign tier exists because the standard colocation playbook fails the requirements of the customers running classified programs.',
    bullets: [
      'NCA cybersecurity framework alignment built into every sovereign deployment.',
      'Saudi-cleared operations personnel option for classified workloads.',
      'Air-gapped suites with no shared infrastructure to other tenants.',
      'Supply-chain integrity attestation across hardware and software stack.',
    ],
  },
  features: {
    eyebrow: 'Sovereign capabilities',
    title: 'The integrated security envelope.',
    items: [
      { Icon: Lock, title: 'Physical isolation', body: 'Dedicated suites, dedicated power distribution, dedicated cooling loops, dedicated cabling — no shared infrastructure with non-cleared tenants.' },
      { Icon: Users, title: 'Personnel clearance', body: 'Saudi-national operations staff option. Cleared escorts for vendor and visitor access. Personnel security policy aligned to your standard.' },
      { Icon: ShieldCheck, title: 'Hardened perimeter', body: 'K-rated barriers, anti-tailgating mantraps, biometric multi-factor at every layer, 24/7 cleared SOC.' },
      { Icon: Eye, title: 'Surveillance & audit', body: 'Comprehensive video coverage with sovereign-grade retention. Quarterly customer-witnessed audits. Audit log immutability guaranteed.' },
      { Icon: Network, title: 'Network isolation', body: 'Dedicated cabling, isolated MMR egress, sovereign-grade DDoS and BGP isolation. No shared network paths.' },
      { Icon: FileCheck, title: 'Compliance', body: 'NCA cybersecurity framework, SAMA financial regulations, sector-specific classification regimes — all aligned by default.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'What sovereign customers run with us.',
    items: [
      { title: 'Sovereign AI initiatives', body: 'Domestic GPU compute capability for defense, intelligence, and policy AI workloads with full data residency and air-gapped processing.' },
      { title: 'Classified mission systems', body: 'Tier-classified mission systems requiring physical isolation, cleared personnel, and integrated security audit.' },
      { title: 'Critical national infrastructure', body: 'Ministerial systems, identity programs, and critical national platforms with the redundancy and security posture they require.' },
    ],
  },
  specs: {
    title: 'Sovereign · Capability Profile',
    items: [
      { label: 'Suite isolation', value: 'Air-gapped, dedicated suites' },
      { label: 'Personnel', value: 'Saudi-national operations option' },
      { label: 'Compliance', value: 'NCA, SAMA, sector classification' },
      { label: 'Physical perimeter', value: 'K-rated, biometric, anti-tailgating' },
      { label: 'Power redundancy', value: '2N standard for sovereign tier' },
      { label: 'Audit', value: 'Customer-witnessed quarterly' },
      { label: 'Supply chain', value: 'Hardware/software attestation' },
      { label: 'Engagement', value: 'By direct conversation only' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
