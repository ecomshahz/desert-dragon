import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { InsightsClient } from './InsightsClient'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Insights',
  description:
    'Field reports from the AI infrastructure frontier. Engineering, market analysis, sustainability, and company perspectives from the Desert Dragon team.',
  path: '/insights',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Field reports from the
            <br />
            <span className="sand-text">AI infrastructure frontier.</span>
          </>
        }
        description="Engineering deep-dives, market analysis, sustainability briefings, and company perspectives from the team building the Kingdom's AI compute backbone. Written by the people doing the work — not by a marketing team."
      />
      <Section>
        <InsightsClient />
      </Section>
      <FinalCTA />
    </>
  )
}
