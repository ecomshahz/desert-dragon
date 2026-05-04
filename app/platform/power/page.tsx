import type { Metadata } from 'next'
import { Zap, Battery, Sun, Activity, GitMerge, Shield } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Power Architecture',
  description:
    "Desert Dragon's 187 MW power architecture: N+1 utility feeds, 2N UPS option, on-site generation, PPA structures, and AI-driven monitoring through Finblade.",
  path: '/platform/power',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Platform · Power Architecture',
    title: (
      <>
        187 megawatts.
        <br />
        <span className="sand-text">Built for the workloads the grid wasn&rsquo;t.</span>
      </>
    ),
    description:
      "AI training racks draw four to ten times the power of a traditional rack. Our power architecture was redesigned from the substation forward — utility feeds, UPS topology, on-site generation, and energy contracting — for that reality.",
    primaryCta: { label: 'Discuss Your Power Profile', href: '/contact?intent=sales&product=power' },
    secondaryCta: { label: 'Wholesale Power', href: '/solutions/hyperscale' },
    image: '/images/desert-aerial.svg',
    imageAlt: 'Desert Dragon facility at the substation step-down',
  },
  intro: {
    eyebrow: 'The architecture',
    title: 'From the substation to the rack.',
    body: 'Power for an AI-era data center is not a back-office concern — it is the binding constraint on what you can host, when you can host it, and how it scales. Our power architecture is designed end-to-end, from the substation step-down through the medium-voltage distribution, the UPS topology, the static transfer switches, and the rack-level power distribution units, against the requirements of 100 kW racks and the redundancy expectations of mission-critical tenants.',
    bullets: [
      'N+1 utility feeds to every facility, with diverse-route redundancy.',
      '2N UPS configuration available for tier-IV-class workloads.',
      'On-site backup generation sized for full facility load.',
      'Long-term PPA structures available for hyperscale customers.',
    ],
  },
  specs: {
    title: 'Power · Portfolio Capacity',
    items: [
      { label: 'Total committed capacity', value: '187 MW across portfolio' },
      { label: 'Utility configuration', value: 'N+1 medium-voltage feeds' },
      { label: 'UPS topology', value: 'N+1 standard, 2N available' },
      { label: 'On-site generation', value: 'Backup generators sized for full IT load' },
      { label: 'Static transfer switches', value: 'Dual-source ATS at distribution level' },
      { label: 'PDU topology', value: '3-phase rack PDUs with intelligent metering' },
      { label: 'PPA structures', value: 'Wholesale, fixed-rate, indexed available' },
      { label: 'Renewable integration', value: 'Roadmap to 2029 — see Sustainability' },
    ],
  },
  features: {
    eyebrow: 'Power architecture',
    title: 'The stack from substation to rack.',
    items: [
      { Icon: GitMerge, title: 'Utility entrance', body: 'Diverse medium-voltage feeds from independent substation paths. Step-down transformers in N+1 configuration.' },
      { Icon: Battery, title: 'UPS systems', body: 'E-series UPS systems in N+1 standard configuration. 2N option for tier-IV-class redundancy.' },
      { Icon: Zap, title: 'On-site generation', body: 'Diesel backup generators sized for full IT load with 72+ hours of fuel reserve. Tested under load monthly.' },
      { Icon: Shield, title: 'Static transfer switches', body: 'Dual-source ATS at distribution level. Sub-cycle transfer between sources — no perceptible interruption.' },
      { Icon: Activity, title: 'Finblade power monitoring', body: 'Real-time power telemetry from substation through PDU. Customer-facing dashboards for tenant transparency.' },
      { Icon: Sun, title: 'Renewable PPA roadmap', body: 'Long-term renewable PPAs scaling toward Vision 2030 targets. Solar and wind structures under negotiation.' },
    ],
  },
  cards: {
    eyebrow: 'Engagement models',
    title: 'How customers contract power.',
    items: [
      { title: 'Wholesale lease', body: 'Multi-megawatt leases at fixed rate or indexed structure. Power, space, and cooling delivered as a turnkey hall.', href: '/solutions/hyperscale' },
      { title: 'Customer-procured PPA', body: 'For hyperscalers with their own utility relationships, we facilitate direct PPAs with the customer as named offtaker.' },
      { title: 'Colocation power', body: 'For enterprise colocation, power is delivered on a per-kW basis with 2N or N+1 architecture per customer choice.', href: '/solutions/colocation' },
    ],
  },
  quote: {
    text: 'Power is the constraint. Get the substation right, and everything downstream becomes engineering. Get it wrong, and no amount of clever cooling will save you.',
    name: 'Robert Karssiens',
    title: 'Strategic Advisor — Power',
    initials: 'RK',
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
