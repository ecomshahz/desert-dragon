export interface Leader {
  name: string
  title: string
  group: 'executive' | 'advisor'
  tags: string[]
  bio: string
  linkedin?: string
}

export const leaders: Leader[] = [
  {
    name: 'Khurram Shah',
    title: 'CEO & COO',
    group: 'executive',
    tags: ['Operations', 'Hyperscale', 'P&L'],
    bio: "Khurram leads operations and strategy across Desert Dragon's five-facility footprint. He has spent over 25 years scaling mission-critical infrastructure across North America, Europe, and the Middle East — from greenfield site selection through Tier III certification and hyperscale customer onboarding. He sets the operating standard the rest of the bench is held to.",
  },
  {
    name: 'Khanh Ho Si',
    title: 'Chief Technology Officer',
    group: 'executive',
    tags: ['Liquid Cooling', 'AI Compute', 'Engineering'],
    bio: 'Khanh is the technical author of Desert Dragon\'s AI-native architecture. With prior tenures at Hydro66 and Northern Data designing immersion and direct-to-chip cooling environments at scale, he leads the engineering organization responsible for thermal, mechanical, and electrical design across every site in the portfolio.',
  },
  {
    name: 'Ahmad Mansour',
    title: 'Executive Director, Engineering',
    group: 'executive',
    tags: ['Mechanical', 'Construction', 'Tier III'],
    bio: "Ahmad runs the engineering execution function — the team that takes Khanh's designs through detailed engineering, construction documentation, vendor coordination, and Uptime Institute certification. He has personally taken three facilities through Tier III Design and Constructed Facility certification in the last 18 months.",
  },
  {
    name: 'Mohammed AlDhabaan',
    title: 'Chairman',
    group: 'executive',
    tags: ['Saudi Strategy', 'Capital', 'Vision 2030'],
    bio: "Mohammed is Desert Dragon's founding chairman and the strategic architect behind the platform's $2.5B capital plan. He is responsible for relationships with the Kingdom's sovereign capital sources, regulatory bodies, and Vision 2030 program offices, and chairs the company's investment committee.",
  },
  {
    name: 'Muzammil Ahmed',
    title: 'VP, ICT',
    group: 'executive',
    tags: ['Networking', 'Carriers', 'Fabric'],
    bio: 'Muzammil leads networking, connectivity, and the carrier ecosystem across all sites. His remit covers cross-connect strategy, dark fiber procurement, AI fabric design (InfiniBand and RoCE), and the public peering and private NNI relationships that anchor Desert Dragon as a carrier-neutral hub.',
  },
  {
    name: 'Sajid Khan',
    title: 'Director, Procurement',
    group: 'executive',
    tags: ['Supply Chain', 'Vendor Strategy'],
    bio: "Sajid runs the procurement function responsible for sourcing the long-lead equipment behind Desert Dragon's buildout — switchgear, generators, UPS systems, immersion coolant, and GPU-class compute hardware. His vendor diversification work has held the buildout schedule through global supply constraints.",
  },
  {
    name: 'Farah Zeid',
    title: 'Director, Administration',
    group: 'executive',
    tags: ['HR', 'Saudi Workforce', 'Operations'],
    bio: 'Farah leads people operations, Saudi nationalization programs, and the administrative backbone that supports a multi-site infrastructure operator. She owns the partnerships with Saudi universities and technical institutes that feed the next generation of data center operators into Desert Dragon.',
  },
  {
    name: 'Martin Portocarrero',
    title: 'Director, Finance',
    group: 'executive',
    tags: ['Capital Markets', 'Project Finance'],
    bio: 'Martin runs the finance function, including the project finance structures and corporate facility behind the $2.5B capital program. Prior tenure includes 15+ years in project finance and infrastructure capital across emerging markets.',
  },
  {
    name: 'Abdullah Almazny',
    title: 'General Manager',
    group: 'executive',
    tags: ['Site Operations', 'Customer Success'],
    bio: 'Abdullah is the site GM responsible for live customer operations — the team behind the SLA, the SOC, and the day-to-day relationship with every tenant in the facility.',
  },
  {
    name: 'Dan Scarbrough',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['Hyperscale Strategy', 'Northern Data'],
    bio: 'Dan advises on hyperscale go-to-market strategy. Former senior leadership at Northern Data, with deep relationships across the global hyperscaler procurement community.',
  },
  {
    name: 'Loren Long',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['Operations', 'News Corp'],
    bio: 'Loren advises on global operations and the operating standard that mature enterprise customers expect. Former senior infrastructure leader at News Corporation, with 30+ years operating mission-critical environments.',
  },
  {
    name: 'Paul Morisson',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['AI', 'Green Energy'],
    bio: 'Paul advises on AI workload requirements and the intersection of compute infrastructure with renewable energy strategy. He has spent the last decade at the cutting edge of green-grid AI infrastructure.',
  },
  {
    name: 'Luke Good',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['Capital Markets'],
    bio: 'Luke advises on capital structure and institutional investor relations.',
  },
  {
    name: 'Robert Karssiens',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['Power', 'PPAs'],
    bio: 'Robert advises on power agreements, utility procurement, and the long-term PPA strategy that underpins Desert Dragon\'s energy economics.',
  },
  {
    name: 'Dr. Kholood AlNutaifi',
    title: 'Strategic Advisor',
    group: 'advisor',
    tags: ['Sovereign AI', 'Regulatory'],
    bio: "Dr. Kholood advises on sovereign AI and the regulatory environment that defines KSA's data residency and security requirements. Recognized voice in the Kingdom's AI policy landscape.",
  },
  {
    name: 'Tobias Hooton',
    title: 'Board Advisor — Strategy',
    group: 'advisor',
    tags: ['Strategy', 'Markets'],
    bio: 'Tobias advises the board on market strategy, competitive positioning, and the long-arc product roadmap.',
  },
]
