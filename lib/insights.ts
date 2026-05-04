export interface Article {
  slug: string
  title: string
  abstract: string
  category: 'engineering' | 'market' | 'sustainability' | 'company'
  author: string
  authorTitle: string
  readingTime: number
  publishedAt: string
  featured?: boolean
}

export const articles: Article[] = [
  {
    slug: 'why-immersion-cooling-is-no-longer-optional',
    title: 'Why immersion cooling is no longer optional for AI training clusters',
    abstract:
      'NVIDIA H100 GPUs draw 700W. B200 modules draw over 1,000W. A single AI training rack now exceeds 100kW — eight times what a traditional data center was built to dissipate. We walk through the thermodynamics, the operating economics, and the design choices that made dielectric immersion the only viable path for serious AI compute.',
    category: 'engineering',
    author: 'Khanh Ho Si',
    authorTitle: 'Chief Technology Officer',
    readingTime: 12,
    publishedAt: '2026-04-22',
    featured: true,
  },
  {
    slug: 'economics-of-gpu-compute-in-the-kingdom-2026',
    title: 'The economics of GPU compute in the Kingdom: a 2026 capacity outlook',
    abstract:
      "An honest look at what GPU compute will cost in Saudi Arabia over the next 36 months — what's driving demand, where the supply constraints are, and how power, land, and capital intersect with hyperscaler procurement timelines. Includes our internal capacity outlook through 2029.",
    category: 'market',
    author: 'Tobias Hooton',
    authorTitle: 'Board Advisor — Strategy',
    readingTime: 18,
    publishedAt: '2026-04-08',
    featured: true,
  },
  {
    slug: 'three-uptime-certifications-in-eighteen-months',
    title: 'From design to operations: how we earned three Uptime certifications in 18 months',
    abstract:
      'A field report from the engineering team. The pre-design discipline that pays off at certification. The four mistakes most operators make on Tier III Design submission. The audit prep cadence that turned what is normally a six-month back-and-forth into a clean first-pass approval.',
    category: 'engineering',
    author: 'Ahmad Mansour',
    authorTitle: 'Executive Director, Engineering',
    readingTime: 14,
    publishedAt: '2026-03-19',
  },
  {
    slug: 'inside-our-187-mw-buildout',
    title: 'Inside our 187 MW buildout: a site visit',
    abstract:
      "A walk-through of the active facility — from the substation step-down to the immersion gallery floor. Photographs, build sequencing, and the why behind some of the less obvious design choices visitors notice on a tour but don't always get explained.",
    category: 'company',
    author: 'Editorial team',
    authorTitle: '',
    readingTime: 9,
    publishedAt: '2026-03-04',
  },
  {
    slug: 'sovereign-ai-data-residency-ksa',
    title: 'Sovereign AI: what KSA’s data residency requirements mean for global cloud architecture',
    abstract:
      "A briefing on the Kingdom's data residency, classification, and sovereignty requirements as they apply to cross-border AI workloads — and the specific architectural patterns that satisfy them without compromising training throughput.",
    category: 'market',
    author: 'Dr. Kholood AlNutaifi',
    authorTitle: 'Strategic Advisor',
    readingTime: 11,
    publishedAt: '2026-02-21',
  },
  {
    slug: 'pue-is-dead-wue-is-dying',
    title: 'PUE is dead. WUE is dying. The new metrics for AI-era facilities',
    abstract:
      'PUE was a useful proxy for the air-cooled era. It rewards facilities for being efficient at the wrong things in a 100kW/rack world. Here is the metric stack we run on internally — and the one we believe will become the operating-floor standard by 2028.',
    category: 'sustainability',
    author: 'Paul Morisson',
    authorTitle: 'Strategic Advisor',
    readingTime: 10,
    publishedAt: '2026-02-05',
  },
  {
    slug: 'hot-aisle-to-liquid-retrofit-playbook',
    title: 'Hot-aisle to liquid: a retrofit playbook for legacy enterprise data centers',
    abstract:
      "For enterprise teams sitting on a 5–15MW air-cooled estate that needs to host AI inference: a sequenced retrofit plan from hot-aisle containment through DTC, with the structural, plumbing, and operational gating items most teams underestimate.",
    category: 'engineering',
    author: 'Engineering team',
    authorTitle: '',
    readingTime: 13,
    publishedAt: '2026-01-23',
  },
  {
    slug: 'power-agreements-in-the-kingdom',
    title: 'Power agreements in the Kingdom: a guide for hyperscaler procurement teams',
    abstract:
      "How power procurement works in KSA — utility structure, PPA mechanics, the renewable integration roadmap, and the contractual levers hyperscalers should be negotiating into their wholesale leases.",
    category: 'market',
    author: 'Robert Karssiens',
    authorTitle: 'Strategic Advisor',
    readingTime: 15,
    publishedAt: '2026-01-08',
  },
  {
    slug: 'thirty-year-arc-of-cooling',
    title: 'The 30-year arc of data center cooling — and where it goes next',
    abstract:
      "From CRAC units to hot-aisle containment to liquid. A look back at three decades of thermal management in commercial data centers and a thesis on the next decade — including why two-phase immersion is closer than the market thinks.",
    category: 'engineering',
    author: 'Dan Scarbrough',
    authorTitle: 'Strategic Advisor',
    readingTime: 16,
    publishedAt: '2025-12-12',
  },
]

export function articleHref(slug: string) {
  return `/insights/${slug}`
}
