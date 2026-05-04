import type { Metadata } from 'next'
import { LineChart, Zap, ShieldCheck, Network, Clock, FileCheck } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Financial Services',
  description:
    'SAMA-compliant colocation for Saudi banks, exchanges, fintechs, and high-frequency trading firms. Sub-microsecond cross-connects, 2N power, and the audit posture financial regulators demand.',
  path: '/industries/financial-services',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Industries · Financial Services',
    title: (
      <>
        For the workloads
        <br />
        <span className="sand-text">that move markets.</span>
      </>
    ),
    description:
      'SAMA-compliant by default. Sub-microsecond cross-connects to Saudi exchanges. 2N power. The audit posture and operating discipline that financial regulators expect from the floor your trading systems run on.',
    primaryCta: { label: 'Discuss Your Compliance Profile', href: '/contact?intent=sales&industry=financial' },
  },
  intro: {
    eyebrow: 'The challenge',
    title: 'Financial workloads punish operating mediocrity.',
    body: 'A 30-second power blip in a generic colocation facility will cost a bank client conversations, a clearing-house its membership standing, and a high-frequency trading firm its quarter. Saudi financial services regulation (SAMA) and global frameworks (PCI-DSS, ISO 27001, SOC 2) all encode the operating expectations the financial industry has built up over decades of incidents. We operate against that bar by default, with the audit posture and customer-witnessed governance financial customers expect.',
    bullets: [
      'SAMA financial-services regulation compliance built-in.',
      '2N power architecture standard for financial workloads.',
      'Sub-microsecond cross-connects to Saudi exchanges and clearing systems.',
      'Customer-witnessed quarterly audits and full audit-log immutability.',
    ],
  },
  features: {
    eyebrow: 'Financial capabilities',
    title: 'What we deliver against the financial bar.',
    items: [
      { Icon: Zap, title: '2N power', body: 'Fully duplicated power paths from utility entrance through PDU. Zero single points of failure on the power critical path.' },
      { Icon: Network, title: 'Exchange cross-connects', body: 'Direct fiber to Saudi exchanges and clearing systems. Sub-microsecond latency on co-located trading deployments.' },
      { Icon: Clock, title: 'Time synchronization', body: 'Stratum-1 NTP/PTP time service for trading and audit-log ordering. GPS-disciplined oscillators with redundant references.' },
      { Icon: ShieldCheck, title: 'Physical security', body: 'Multi-factor biometric access. Customer-witnessed quarterly audits. Cage-level granular access control.' },
      { Icon: FileCheck, title: 'Compliance frameworks', body: 'SAMA, PCI-DSS, ISO 27001, SOC 2 Type II, GDPR-equivalent customer data handling — all aligned by default.' },
      { Icon: LineChart, title: 'Finblade audit telemetry', body: 'Full audit logs with cryptographic immutability. Customer-direct API access for SIEM integration and regulatory submission.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'Where financial customers run with us.',
    items: [
      { title: 'High-frequency trading', body: 'Co-located trading systems with sub-microsecond cross-connects to Saudi exchanges. Tier-IV-class power redundancy.' },
      { title: 'Core banking', body: 'Core banking systems for Saudi banks operating against SAMA compliance, with full DR posture across geographically separated sites.' },
      { title: 'Payment processing', body: 'PCI-DSS-compliant cardholder data environments. Audit-ready, customer-witnessed governance.' },
    ],
  },
  specs: {
    title: 'Financial Services · Engagement Profile',
    items: [
      { label: 'Compliance', value: 'SAMA, PCI-DSS, ISO 27001, SOC 2' },
      { label: 'Power redundancy', value: '2N standard' },
      { label: 'Time sync', value: 'Stratum-1 NTP/PTP' },
      { label: 'Cross-connect to exchange', value: 'Sub-microsecond' },
      { label: 'Audit governance', value: 'Customer-witnessed quarterly' },
      { label: 'Audit logs', value: 'Cryptographically immutable' },
      { label: 'DR posture', value: 'Geographically separated, RPO < 1 min option' },
      { label: 'Insurance', value: 'Cyber + cargo + business interruption coverage' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
