import type { Metadata } from 'next'
import { Snowflake, Cpu, Wrench, Activity, Layers, GitBranch } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Direct-to-Chip Cooling',
  description:
    'Cold-plate direct-to-chip cooling — up to 80 kW per rack, PUE 1.10–1.15. The pragmatic path to high-density compute with the operational continuity of traditional rack architectures.',
  path: '/platform/direct-to-chip',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Platform · Direct-to-Chip Cooling',
    title: (
      <>
        Liquid where it
        <br />
        <span className="sand-text">matters most.</span>
      </>
    ),
    description:
      "Cold-plate direct-to-chip cooling delivers the thermal headroom of liquid systems with the operational familiarity of traditional rack architectures. The pragmatic path to 80 kW racks.",
    primaryCta: { label: 'Reserve DTC Capacity', href: '/contact?intent=sales&product=dtc' },
    secondaryCta: { label: 'Download Technical Brief', href: '/contact?intent=brief&product=dtc' },
    image: '/images/facility-dtc.svg',
    imageAlt: 'Direct-to-chip cooled rack rows with cold-plate piping',
  },
  intro: {
    eyebrow: 'The architecture',
    title: 'Liquid the chips need. Air for everything else.',
    body: "Cold-plate DTC routes coolant directly to processor cold plates, capturing 70–80% of rack heat at source while leaving the rest of the rack — drives, NICs, ancillary boards — air-cooled. The result is liquid-grade thermal performance with the familiar operational model of an air-cooled hall: same rack form factor, same hot-aisle/cold-aisle layout, same servicing approach.",
    bullets: [
      'Captures heat at the highest-energy components, where it actually matters.',
      'Compatible with most modern server designs without specialized chassis.',
      'Faster to deploy than full immersion — useful for compressed schedules.',
      'Operationally familiar to teams running existing air-cooled estates.',
    ],
  },
  specs: {
    title: 'DTC · Production Specs',
    description: 'Production specifications across active DTC deployments in our Riyadh facility.',
    items: [
      { label: 'Cold-plate technology', value: 'Cu cold plates, treated water/glycol secondary loop' },
      { label: 'Rack density', value: 'Up to 80 kW' },
      { label: 'Annualized PUE', value: '1.10–1.15' },
      { label: 'Heat capture at chip', value: '70–80%' },
      { label: 'Coolant distribution units', value: 'In-row CDUs, N+1' },
      { label: 'Compatible hardware', value: 'NVIDIA H100, H200, custom DTC SKUs' },
      { label: 'Deployment lead time', value: '6–10 weeks per pod, post-design freeze' },
      { label: 'Certifications', value: 'Uptime Tier III · ASHRAE-aligned' },
    ],
  },
  features: {
    eyebrow: 'How it works',
    title: 'The DTC cooling stack.',
    items: [
      { Icon: Cpu, title: 'Cold plates on chip', body: 'Copper cold plates clamp directly to GPUs and CPUs. Microchannels carry coolant through the highest-energy components.' },
      { Icon: GitBranch, title: 'Manifold + secondary loop', body: 'Quick-disconnect manifold routes treated coolant to each rack. Pressure-balanced flow ensures uniform thermal envelope.' },
      { Icon: Snowflake, title: 'In-row CDU', body: 'Coolant distribution unit transfers heat from the secondary loop to the chilled-water primary. N+1 configuration.' },
      { Icon: Layers, title: 'Hybrid air assist', body: 'Modest in-row air handling captures ancillary heat from drives and NICs that don’t justify cold plates.' },
      { Icon: Wrench, title: 'Live-serviceable', body: 'Quick-disconnects let technicians swap servers without draining the loop. Standard rack maintenance windows.' },
      { Icon: Activity, title: 'Telemetry', body: 'Coolant flow, return temperature, and pressure sensors feed Finblade for predictive analytics and alerting.' },
    ],
  },
  cards: {
    eyebrow: 'Use cases',
    title: 'Where DTC is the right answer.',
    items: [
      { title: 'GPU inference at scale', body: 'High-throughput H100/H200 inference fleets where 40–80 kW racks deliver the right TCO without immersion overhead.', href: '/solutions/ai-compute' },
      { title: 'Mid-density training pods', body: 'Training workloads up to ~80 kW per rack where operational familiarity matters as much as raw thermal headroom.', href: '/solutions/ai-compute' },
      { title: 'Enterprise AI retrofits', body: 'Enterprise teams retrofitting existing halls to host higher-density GPU workloads without a full immersion rebuild.', href: '/insights/hot-aisle-to-liquid-retrofit-playbook' },
    ],
  },
  quote: {
    text: "DTC is the answer for most enterprise teams entering the AI era. It gets you to 80 kW with engineering that your operations team already understands.",
    name: 'Khanh Ho Si',
    title: 'Chief Technology Officer',
    initials: 'KH',
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
