import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { TourViewer } from '@/components/tour/TourViewer'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: '360° Facility Tour',
  description:
    "Walk the floor remotely. Eight tour stops covering the entrance, air-cooled hall, DTC and immersion pods, power room, MMR, SOC, and customer hoteling.",
  path: '/tour',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="360° Facility Tour"
        title={
          <>
            Walk the floor
            <br />
            <span className="sand-text">without leaving your desk.</span>
          </>
        }
        description="Eight tour stops covering the security envelope, the three cooling halls, power distribution, the meet-me-room, the SOC, and customer hoteling. Click hotspots for component-level detail. Schedule an in-person tour when you're ready to see it in person."
      />
      <Section>
        <TourViewer />
      </Section>
      <FinalCTA />
    </>
  )
}
