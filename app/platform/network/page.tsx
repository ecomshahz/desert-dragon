import type { Metadata } from 'next'
import { Network, Globe, Radio, ShieldAlert, GitBranch, Server } from 'lucide-react'
import { StandardPage, type StandardPageData } from '@/components/sections/StandardPage'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Network Fabric',
  description:
    "Carrier-neutral, latency-optimized network fabric. InfiniBand and RoCE for AI clusters. Cross-connects to STC, Mobily, Zain, and global carriers. Optimized for Riyadh-Dubai-Frankfurt-Singapore latency.",
  path: '/platform/network',
})

const data: StandardPageData = {
  hero: {
    eyebrow: 'Platform · Network Fabric',
    title: (
      <>
        Carrier-neutral.
        <br />
        <span className="sand-text">Latency-optimized.</span>
        <br />
        Built for AI fabrics.
      </>
    ),
    description:
      'A meet-me-room ecosystem spanning the Kingdom\'s major carriers, hyperscale on-ramps, and global subsea reach. AI fabric support for InfiniBand and RoCE clusters at scale.',
    primaryCta: { label: 'Talk to a Network Architect', href: '/contact?intent=engineering' },
  },
  intro: {
    eyebrow: 'The fabric',
    title: 'Carrier-neutral by policy. AI-optimized by design.',
    body: 'A modern data center is only as good as its connectivity. Our meet-me-room operates as a carrier-neutral hub — no preferred-carrier exclusivity, no transit margin, just the broadest possible reach for our tenants. On the compute side, our halls are built to host the InfiniBand, RoCE, and NVLink-class fabrics that AI training and inference demand.',
    bullets: [
      'Carrier-neutral MMR with diverse cross-connect ecosystem.',
      'AI-fabric support: InfiniBand, RoCE v2, NVLink — no air-gap between racks.',
      'Sub-millisecond latency to regional capitals on diverse paths.',
      'Subsea reach to Frankfurt, Singapore, and beyond via diverse landing stations.',
    ],
  },
  specs: {
    title: 'Network · Production Capability',
    items: [
      { label: 'Carrier ecosystem', value: 'STC, Mobily, Zain, Go Telecom, regional ISPs' },
      { label: 'AI fabric support', value: 'InfiniBand HDR/NDR, RoCE v2, NVLink' },
      { label: 'Cross-connects', value: 'Single-mode fiber, 100G, 400G, 800G' },
      { label: 'Internet exchange', value: 'On-net peering with regional IXP' },
      { label: 'DDoS protection', value: 'Always-on scrubbing, BGP blackhole signaling' },
      { label: 'Latency · Riyadh ↔ Dubai', value: '~6 ms' },
      { label: 'Latency · Riyadh ↔ Frankfurt', value: '~85 ms' },
      { label: 'Latency · Riyadh ↔ Singapore', value: '~120 ms' },
    ],
  },
  features: {
    eyebrow: 'Network capabilities',
    title: 'Built for the workloads that hate jitter.',
    items: [
      { Icon: Network, title: 'AI training fabric', body: 'InfiniBand HDR/NDR fabric for multi-thousand-GPU training pods. Non-blocking topology, RDMA-grade latency.' },
      { Icon: Server, title: 'AI inference fabric', body: 'RoCE v2 fabric for high-throughput inference. Sub-microsecond intra-rack, low-microsecond inter-rack.' },
      { Icon: Globe, title: 'Subsea reach', body: 'Diverse paths to Frankfurt, Singapore, Marseille, and beyond. Built for sovereign-cloud regions with global egress requirements.' },
      { Icon: Radio, title: 'Carrier ecosystem', body: 'STC, Mobily, Zain, Go Telecom, and regional ISPs all on-net. Cross-connect SLAs with sub-day provisioning.' },
      { Icon: ShieldAlert, title: 'DDoS & BGP protection', body: 'Always-on scrubbing for tenant-facing services. BGP blackhole signaling for denial-of-service mitigation.' },
      { Icon: GitBranch, title: 'Cross-connect SLAs', body: 'Single-mode fiber cross-connects with 99.99% availability SLA. Smart-hands provisioning within four hours.' },
    ],
  },
  cards: {
    eyebrow: 'Latency map',
    title: 'Where your traffic goes from here.',
    items: [
      { title: 'GCC (Dubai, Doha)', body: 'Sub-10 ms to GCC capitals on diverse subsea and terrestrial paths. Critical for cross-region active/active deployments.' },
      { title: 'Europe (Frankfurt, London)', body: 'Sub-100 ms to European hubs. Anchor latencies for global cloud regions and content distribution.' },
      { title: 'Asia (Singapore, Mumbai)', body: 'Optimized paths to Asia via diverse subsea systems. Built for global-spanning sovereign and hyperscale deployments.' },
    ],
  },
}

export default function Page() {
  return <StandardPage data={data} />
}
