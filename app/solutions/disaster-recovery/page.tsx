import type { Metadata } from 'next'
import { Shield, MapPin, Clock, Activity, GitBranch, Workflow } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Disaster Recovery',
  description:
    'DR-as-a-service in geographically separated facilities across the Kingdom. RPO/RTO commitments, failover orchestration, and runbook validation backed by Finblade telemetry.',
  path: '/solutions/disaster-recovery',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Solutions · Disaster Recovery',
    title: (
      <>
        Recovery you&rsquo;ve
        <br />
        <span className="sand-text">already tested.</span>
      </>
    ),
    description:
      "Geographically separated facilities across the Kingdom. Defined RPO/RTO commitments. Quarterly DR drills with full runbook validation. The DR posture customers actually exercise — not just promise.",
    primaryCta: { label: 'Design a DR Posture', href: '/contact?intent=engineering&product=dr' },
  },
  intro: {
    eyebrow: 'The model',
    title: 'DR is only DR if you have actually tested it.',
    body: "Most enterprise DR programs fail their first real test because they were designed to satisfy auditors, not to recover the business. We design DR postures that you exercise — quarterly failover drills with full runbook validation, RPO/RTO measured against the customer's actual recovery time, not aspirational SLAs. Geographically separated facilities (Riyadh, Jeddah, Dammam) with diverse network paths and dedicated DR replication bandwidth.",
    bullets: [
      'Geographically separated DR sites across multiple Saudi regions.',
      'RPO from < 1 minute (synchronous replication) to 24 hours (backup-based).',
      'RTO from minutes (hot standby) to hours (cold restore).',
      'Quarterly DR drills with documented runbook validation.',
    ],
  },
  features: {
    eyebrow: 'DR capabilities',
    title: 'The DR stack.',
    items: [
      { Icon: MapPin, title: 'Geographic separation', body: 'Riyadh, Jeddah, and Dammam facilities provide intra-Kingdom DR with diverse seismic, weather, and grid exposure.' },
      { Icon: GitBranch, title: 'Replication', body: 'Synchronous, asynchronous, and snapshot-based replication. Customer choice based on RPO requirements and bandwidth budget.' },
      { Icon: Clock, title: 'RPO / RTO commitments', body: 'Documented, contractually committed RPO and RTO. Service credits structured against actual recovery time.' },
      { Icon: Workflow, title: 'Runbook design', body: 'Joint runbook design with the customer recovery team. Versioned, testable, and updated on every infrastructure change.' },
      { Icon: Shield, title: 'Failover orchestration', body: 'Automated failover for network, DNS, and IAM with manual-gate options for high-stakes systems.' },
      { Icon: Activity, title: 'DR drills', body: 'Quarterly drills with full runbook execution. Drill outcomes documented, deviations remediated.' },
    ],
  },
  cards: {
    eyebrow: 'DR tiers',
    title: 'Posture by criticality.',
    items: [
      { title: 'Hot standby', body: 'Synchronous replication, sub-minute RPO, minutes RTO. For systems where downtime is measured in revenue-per-minute.' },
      { title: 'Warm standby', body: 'Asynchronous replication, ~5-minute RPO, ~30-minute RTO. The economical default for most enterprise systems.' },
      { title: 'Cold restore', body: 'Backup-based, ~24-hour RPO, hours RTO. For systems where the cost of warm capacity outweighs the cost of restore time.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
