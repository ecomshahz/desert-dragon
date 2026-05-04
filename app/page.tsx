import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { ProblemStatement } from '@/components/sections/ProblemStatement'
import { Pillars } from '@/components/sections/Pillars'
import { PlatformShowcase } from '@/components/sections/PlatformShowcase'
import { Workloads } from '@/components/sections/Workloads'
import { CalculatorSection } from '@/components/sections/CalculatorSection'
import { CustomerProof } from '@/components/sections/CustomerProof'
import { OperatingBench } from '@/components/sections/OperatingBench'
import { SustainabilityStrip } from '@/components/sections/SustainabilityStrip'
import { InsightsPreview } from '@/components/sections/InsightsPreview'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: "The Kingdom's AI Compute Backbone",
  description:
    "Desert Dragon Data Centers — Saudi Arabia's first AI-native immersion and direct-to-chip cooled hyperscale platform. 187 MW. Tier III certified. Vision 2030 aligned.",
  path: '/',
})

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProblemStatement />
      <Pillars />
      <PlatformShowcase />
      <Workloads />
      <CalculatorSection />
      <CustomerProof />
      <OperatingBench />
      <SustainabilityStrip />
      <InsightsPreview />
      <FinalCTA />
    </>
  )
}
