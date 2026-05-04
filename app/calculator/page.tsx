import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Calculator } from '@/components/interactive/Calculator'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Capacity Calculator',
  description:
    "Size your deployment in megawatts, kilowatt-hours, and CO₂. A reference estimate for your team's capacity planning, with 3-year and 5-year TCO modeling.",
  path: '/calculator',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Capacity Calculator"
        title={
          <>
            Size your
            <br />
            <span className="sand-text">deployment.</span>
          </>
        }
        description="A live, reference estimate for your team's capacity planning. Adjust racks, density, cooling, workload, and redundancy. Numbers update instantly, including 3-year and 5-year TCO modeling and KSA/US/EU carbon comparison."
      />
      <Section>
        <Calculator detailed />
      </Section>
      <FinalCTA />
    </>
  )
}
