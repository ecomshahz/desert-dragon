import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'About Desert Dragon',
  description:
    "Desert Dragon Data Centers — building the Kingdom of Saudi Arabia's AI compute backbone. $2.5B committed. 187 MW. Five facilities. Vision 2030 aligned.",
  path: '/company/about',
})

const numbers = [
  { value: '$2.5B', label: 'Committed capital' },
  { value: '187 MW', label: 'Deployed + committed capacity' },
  { value: '5', label: 'Facilities across the Kingdom' },
  { value: '7,000+', label: 'High-density racks at full buildout' },
  { value: '500–700', label: 'Direct Saudi jobs at full operation' },
  { value: '1,000–3,000', label: 'Indirect jobs across construction and supply chain' },
]

const timeline = [
  { year: '2024', title: 'Founding', body: 'Desert Dragon founded with anchor commitment from Saudi sovereign capital. Initial site selection in Riyadh.' },
  { year: '2025', title: 'Tier III Design certification', body: 'First Tier III Design certification issued for the Riyadh flagship facility. Engineering team scaled to 50+ across mechanical, electrical, network, and operations.' },
  { year: '2026', title: 'First customer live', body: 'First wholesale customer deployment goes live. Tier III Constructed Facility certification issued. AI compute platform launched with first H100 immersion pod.' },
  { year: '2027', title: 'Multi-facility expansion', body: 'Second and third facility construction commences. Sovereign-tier offering launched. First MEC edge deployments at regional aggregation points.' },
  { year: '2028', title: 'Portfolio full operations', body: 'All five facilities online. 187 MW fully committed. Tier III Operations certification across the portfolio.' },
  { year: '2029+', title: 'Continuous improvement', body: 'Renewable PPA integration scaling. Carbon footprint monitoring rolling out portfolio-wide. Two-phase immersion in production.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="About Desert Dragon"
        title={
          <>
            Building the Kingdom&rsquo;s
            <br />
            <span className="sand-text">digital backbone.</span>
          </>
        }
        description="Desert Dragon was founded to close a strategic gap: the Kingdom needed a sovereign, AI-native data center platform engineered to its regulatory, security, and energy environment. We are building it — facility by facility, certification by certification, customer by customer."
        primaryCta={{ label: 'Meet the Team', href: '/company/leadership' }}
        secondaryCta={{ label: 'Read the Insights', href: '/insights' }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">The mission</p>
              <h2 className="font-display text-h2 text-bone gradient-text">
                Sovereign infrastructure for the AI era.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-body-lg text-mist">
                Vision 2030 set the destination. The AI compute revolution set the timeline. Desert Dragon was built to deliver the infrastructure that takes the Kingdom from policy to platform: the data centers behind the sovereign cloud regions, the immersion-cooled GPU pods behind the AI initiatives, the carrier-neutral hubs behind the connectivity ambitions. We exist to make sure that when the Kingdom needs hyperscale-grade AI compute on its own terms, it has a domestic platform engineered to deliver it.
              </p>
              <p className="mt-6 text-body-lg text-mist">
                This is not greenfield generic colocation. It is purpose-built infrastructure for a specific moment in the Kingdom&rsquo;s economic transformation, designed by a team that has done it elsewhere and is now delivering it here.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="midnight">
        <SectionHeading
          eyebrow="The numbers"
          title="What $2.5B builds."
          description="The buildout, in measurable commitments."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
          {numbers.map((n) => (
            <div key={n.label} className="bg-obsidian p-7">
              <div className="font-display text-h2 text-sand">{n.value}</div>
              <div className="mt-3 text-body-sm text-mist">{n.label}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="The timeline"
          title="From founding to full operations."
          description="The build-out arc, with the milestones we hold ourselves to."
        />
        <div className="mt-12 space-y-6">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.05}>
              <div className="grid gap-6 rounded-lg border border-steel bg-midnight p-7 sm:grid-cols-12 sm:p-8">
                <div className="sm:col-span-2">
                  <div className="font-display text-h3 text-sand">{item.year}</div>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-h4 text-bone">{item.title}</h3>
                  <p className="mt-3 text-body text-mist">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="midnight">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-5 text-center">A note from the chairman</p>
            <h2 className="text-center font-display text-h2 text-bone gradient-text">
              On the platform, and what it&rsquo;s for.
            </h2>
            <div className="mt-10 space-y-6 text-body-lg text-mist">
              <p>
                The Kingdom is undergoing the most consequential economic transformation of any country alive today. Vision 2030 is not a brand exercise — it is a structural reorganization of how the Saudi economy creates value, and the platform underneath it has to be built before the next decade of value creation can compound on top of it.
              </p>
              <p>
                Data infrastructure is the platform underneath every other platform. AI is the platform underneath the next economic decade. The intersection is what Desert Dragon is built to serve. We are building it Saudi-owned, on Saudi soil, to Saudi standards — operated by a bench of senior infrastructure professionals who have done this elsewhere and chosen to come here and do it here.
              </p>
              <p>
                Capacity is being committed daily. The customers I am most excited about are the ones who will look back in five years and recognize that the decision to commit early was the decision that made everything that came after possible.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4 border-t border-steel pt-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand/15 font-display text-body-sm text-sand">MA</div>
              <div>
                <div className="text-body-sm font-medium text-bone">Mohammed AlDhabaan</div>
                <div className="text-caption uppercase text-mist">Chairman</div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-5">Saudi workforce commitment</p>
            <h2 className="font-display text-h2 text-bone gradient-text">A platform built by Saudi engineers.</h2>
            <p className="mt-6 text-body-lg text-mist">
              500–700 direct Saudi jobs at full operation. 1,000–3,000 indirect jobs across construction, supply chain, and supporting industries. A nationalization commitment that runs through every layer of the operating organization, supported by training and certification partnerships with Saudi universities and technical institutes.
            </p>
            <Link href="/company/careers" className="mt-8 inline-flex items-center gap-2 text-body font-medium text-sand transition-colors hover:text-amber">
              Open positions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-5">Sustainability commitment</p>
            <h2 className="font-display text-h2 text-bone gradient-text">Pragmatic. Measurable. On schedule.</h2>
            <p className="mt-6 text-body-lg text-mist">
              Closed-loop cooling. Free-air optimization where viable. AI-driven workload balancing reducing power load by 30%. Carbon footprint monitoring rolling out portfolio-wide by 2029. PUE roadmap aligned to Vision 2030 sustainability targets, executed against measurable annual milestones.
            </p>
            <Link href="/company/sustainability" className="mt-8 inline-flex items-center gap-2 text-body font-medium text-sand transition-colors hover:text-amber">
              Sustainability roadmap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </Section>

      <FinalCTA />
    </>
  )
}
