import type { Metadata } from 'next'
import { LineChart, AlertTriangle, Leaf, Workflow, Lock, Cpu } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Finblade — AI Operations Platform',
  description:
    'Finblade is Desert Dragon\'s proprietary AI operations platform: DCIM, predictive maintenance, ESG reporting, and workload optimization unified into a single pane of glass.',
  path: '/platform/finblade',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Platform · Finblade AI Operations',
    title: (
      <>
        Finblade.
        <br />
        <span className="sand-text">The intelligence layer beneath the iron.</span>
      </>
    ),
    description:
      'Our proprietary AI operations platform unifies DCIM, predictive maintenance, ESG reporting, and workload optimization into a single pane of glass. Customer-facing dashboards available for all colocation clients.',
    primaryCta: { label: 'Request a Demo', href: '/contact?intent=engineering&product=finblade' },
  },
  intro: {
    eyebrow: 'The platform',
    title: 'One platform. Every layer.',
    body: 'Modern data center operations are not a single problem. They\'re a portfolio of overlapping problems — power telemetry, thermal optimization, ticketing and remote hands, capacity planning, ESG reporting, predictive failure detection, customer billing, security observability — and most operators run a separate system for each. Finblade unifies them. One data model. One dashboard. One source of truth that customer engineering teams can plug into directly.',
    bullets: [
      'Real-time power, thermal, and network telemetry from substation to PDU.',
      'Predictive maintenance that flags equipment failure 14+ days ahead.',
      'AI workload balancing that has reduced our facility load by 30%.',
      'ESG reporting (CO₂e, PUE, WUE) automated to the tenant level.',
      'Customer-facing dashboards with API access included with every contract.',
    ],
  },
  features: {
    eyebrow: 'What it does',
    title: 'The capabilities, by module.',
    items: [
      { Icon: LineChart, title: 'DCIM & Telemetry', body: 'Real-time and historical telemetry across power, environmental, and network. Drill from MW to single-PDU outlet in two clicks.' },
      { Icon: AlertTriangle, title: 'Predictive maintenance', body: 'Anomaly detection over rotating equipment, UPS health, and switchgear. Flags pre-failure conditions days to weeks ahead.' },
      { Icon: Leaf, title: 'ESG reporting', body: 'Automated PUE, WUE, and CO₂e reporting at facility, hall, and tenant level. Aligned to GRI, SASB, and Vision 2030 frameworks.' },
      { Icon: Workflow, title: 'Workload optimization', body: 'AI-driven workload balancing across thermal zones. Has reduced our portfolio facility load by 30% versus baseline operation.' },
      { Icon: Lock, title: 'Security & access', body: 'Unified physical access logging, video review, and tenant access management. SOC integration for security event correlation.' },
      { Icon: Cpu, title: 'API & integrations', body: 'Customer engineering teams plug their own tools into Finblade. REST and GraphQL APIs, webhooks, S3-compatible export for telemetry archives.' },
    ],
  },
  specs: {
    title: 'Finblade · Technical Profile',
    items: [
      { label: 'Data model', value: 'Time-series + relational hybrid' },
      { label: 'Telemetry frequency', value: '1 Hz default, sub-second on critical sensors' },
      { label: 'Retention', value: '5 years online, lifetime archive' },
      { label: 'API', value: 'REST, GraphQL, webhooks, S3-compatible export' },
      { label: 'Authentication', value: 'SAML 2.0 SSO, OIDC, MFA enforced' },
      { label: 'Access model', value: 'Role-based, tenant-scoped, audit-logged' },
      { label: 'Hosting', value: 'In-region, KSA-resident' },
      { label: 'Compliance', value: 'ISO 27001, SOC 2 Type II in audit' },
    ],
  },
  cards: {
    eyebrow: 'Who uses it',
    title: 'Built for the people running the workload.',
    items: [
      { title: 'Customer engineering teams', body: 'Pull live power and thermal data into your own observability stack. Build alerting, capacity planning, and ESG reporting on top of our APIs.' },
      { title: 'Procurement & FinOps', body: 'Tenant-level cost allocation, energy billing breakdowns, and chargeback automation against your internal cost-center model.' },
      { title: 'ESG & sustainability', body: 'Automated reporting to internal sustainability frameworks. CO₂e, PUE, WUE flowing directly to your reporting workflows.' },
    ],
  },
  quote: {
    text: "Finblade is the part of our platform that customers underestimate before they sign and overuse after they sign. The transparency it gives engineering teams changes the relationship.",
    name: 'Khurram Shah',
    title: 'CEO & COO',
    initials: 'KS',
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
