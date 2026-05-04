export interface NavLink {
  label: string
  href: string
  description?: string
}

export interface NavGroup {
  label: string
  href?: string
  items?: NavLink[]
}

export const navigation: NavGroup[] = [
  {
    label: 'Platform',
    items: [
      { label: 'Immersion Cooling', href: '/platform/immersion-cooling', description: 'Up to 100 kW per rack. PUE 1.05.' },
      { label: 'Direct-to-Chip Cooling', href: '/platform/direct-to-chip', description: 'Up to 80 kW. Operations-friendly.' },
      { label: 'Air-Cooled Halls', href: '/platform/air-cooled', description: 'Tier III certified hyperscale air.' },
      { label: 'Power Architecture', href: '/platform/power', description: '187 MW. N+1 to 2N configurations.' },
      { label: 'Network Fabric', href: '/platform/network', description: 'Carrier-neutral. AI-fabric ready.' },
      { label: 'Finblade AI Operations', href: '/platform/finblade', description: 'The intelligence layer beneath the iron.' },
    ],
  },
  {
    label: 'Solutions',
    items: [
      { label: 'Hyperscale Wholesale', href: '/solutions/hyperscale', description: '1 MW to 50+ MW build-to-suit.' },
      { label: 'AI Compute (GPU-aaS)', href: '/solutions/ai-compute', description: 'H100, H200, B200 clusters.' },
      { label: 'Sovereign Colocation', href: '/solutions/sovereign', description: 'Air-gapped. NCA-aligned.' },
      { label: 'Enterprise Colocation', href: '/solutions/colocation', description: 'Cabinet to cage to suite.' },
      { label: 'Edge Deployments', href: '/solutions/edge', description: 'Regional latency optimization.' },
      { label: 'Disaster Recovery', href: '/solutions/disaster-recovery', description: 'Geographically separated facilities.' },
    ],
  },
  {
    label: 'Industries',
    items: [
      { label: 'Cloud & Hyperscale', href: '/industries/cloud-hyperscale' },
      { label: 'Government & Defense', href: '/industries/government-defense' },
      { label: 'Financial Services', href: '/industries/financial-services' },
      { label: 'Healthcare & Life Sciences', href: '/industries/healthcare' },
      { label: 'Energy & Industrial', href: '/industries/energy-industrial' },
      { label: 'Telecommunications', href: '/industries/telecommunications' },
    ],
  },
  {
    label: 'Company',
    items: [
      { label: 'About Desert Dragon', href: '/company/about' },
      { label: 'Leadership', href: '/company/leadership' },
      { label: 'Sustainability', href: '/company/sustainability' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Press & Media', href: '/company/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Insights',
    href: '/insights',
  },
]

export const footerColumns = [
  {
    title: 'Platform',
    links: [
      { label: 'Immersion Cooling', href: '/platform/immersion-cooling' },
      { label: 'Direct-to-Chip', href: '/platform/direct-to-chip' },
      { label: 'Air-Cooled Halls', href: '/platform/air-cooled' },
      { label: 'Power', href: '/platform/power' },
      { label: 'Network', href: '/platform/network' },
      { label: 'Finblade', href: '/platform/finblade' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Hyperscale Wholesale', href: '/solutions/hyperscale' },
      { label: 'AI Compute', href: '/solutions/ai-compute' },
      { label: 'Sovereign Colocation', href: '/solutions/sovereign' },
      { label: 'Enterprise Colocation', href: '/solutions/colocation' },
      { label: 'Edge', href: '/solutions/edge' },
      { label: 'Disaster Recovery', href: '/solutions/disaster-recovery' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Cloud & Hyperscale', href: '/industries/cloud-hyperscale' },
      { label: 'Government & Defense', href: '/industries/government-defense' },
      { label: 'Financial Services', href: '/industries/financial-services' },
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'Energy & Industrial', href: '/industries/energy-industrial' },
      { label: 'Telecommunications', href: '/industries/telecommunications' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company/about' },
      { label: 'Leadership', href: '/company/leadership' },
      { label: 'Sustainability', href: '/company/sustainability' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Press', href: '/company/press' },
      { label: 'Insights', href: '/insights' },
    ],
  },
  {
    title: 'Engage',
    links: [
      { label: 'Reserve Capacity', href: '/contact?intent=sales' },
      { label: '360° Tour', href: '/tour' },
      { label: 'Capacity Calculator', href: '/calculator' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/legal/privacy' },
      { label: 'Terms', href: '/legal/terms' },
    ],
  },
]
