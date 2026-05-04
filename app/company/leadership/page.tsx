import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { leaders } from '@/lib/leadership'
import { LeaderCard } from './LeaderModal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Leadership',
  description:
    "The bench that's already done it. A leadership team and advisory bench with combined experience across Hydro66, Northern Data, News Corp, and 30+ years in global hyperscale infrastructure.",
  path: '/company/leadership',
})

export default function Page() {
  const executives = leaders.filter((l) => l.group === 'executive')
  const advisors = leaders.filter((l) => l.group === 'advisor')

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title={
          <>
            The bench that&rsquo;s
            <br />
            <span className="sand-text">already done it.</span>
          </>
        }
        description="A leadership team and advisory bench with combined experience across Hydro66, Northern Data, News Corp, and 30+ years in global hyperscale infrastructure — now building it for the Kingdom."
      />

      <Section>
        <SectionHeading
          eyebrow="Executive leadership"
          title="The team running operations."
          description="The people accountable for site selection, engineering, build-out, customer delivery, and live operations across the Desert Dragon portfolio."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {executives.map((leader, i) => (
            <Reveal key={leader.name} delay={(i % 3) * 0.05}>
              <LeaderCard leader={leader} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="midnight">
        <SectionHeading
          eyebrow="Strategic advisors"
          title="The bench that informs the operating standard."
          description="Senior advisors with deep operational, strategic, and policy experience across global hyperscale, energy, capital, and the regulatory landscape that defines the Kingdom's data infrastructure environment."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advisors.map((leader, i) => (
            <Reveal key={leader.name} delay={(i % 3) * 0.05}>
              <LeaderCard leader={leader} />
            </Reveal>
          ))}
        </div>
      </Section>

      <FinalCTA />
    </>
  )
}
