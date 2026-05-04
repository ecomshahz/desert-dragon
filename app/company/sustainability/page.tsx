import type { Metadata } from 'next'
import { Droplets, Leaf, Cpu, Award, Wind, Recycle, Sun, BarChart3 } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Sustainability',
  description:
    "Pragmatic sustainability, measurable progress. Closed-loop cooling, AI workload balancing, renewable PPA roadmap, and the metrics framework operating Saudi data centers actually need.",
  path: '/company/sustainability',
})

const levers = [
  { Icon: Droplets, title: 'Closed-loop cooling', body: 'Immersion halls operate on closed dielectric loops with zero evaporative water consumption. DTC and air halls operate on closed treated-water loops.' },
  { Icon: Wind, title: 'Free-air optimization', body: 'Seasonal use of outside air to reduce mechanical cooling load when ambient permits. Verified savings tracked via Finblade.' },
  { Icon: Cpu, title: 'AI workload balancing', body: 'AI-driven workload placement across thermal zones has reduced our portfolio facility load by 30% versus baseline operation.' },
  { Icon: Recycle, title: 'Hot-aisle containment', body: 'Containment by default in air-cooled halls. Improves cooling efficiency materially over uncontained designs.' },
  { Icon: BarChart3, title: 'E-series UPS', body: 'High-efficiency UPS across new deployments. Sub-1% conversion loss at typical operating loads.' },
  { Icon: Sun, title: 'Renewable PPA roadmap', body: 'Long-term PPA structures scaling toward Vision 2030 targets. Solar and wind structures under negotiation across the portfolio.' },
]

const targets = [
  { metric: 'PUE', current: '1.18 (portfolio average, 2026)', target: '1.15 (portfolio average, 2029)' },
  { metric: 'WUE', current: 'Near-zero (immersion); 0.4 L/kWh (air)', target: '< 0.3 L/kWh (air, 2028)' },
  { metric: 'Renewable %', current: 'Grid-mix dependent', target: '> 30% directly contracted by 2029' },
  { metric: 'Carbon footprint reporting', current: 'In rollout (2027)', target: 'Portfolio-wide tenant-level by 2029' },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title={
          <>
            Pragmatic sustainability.
            <br />
            <span className="sand-text">Measurable progress.</span>
          </>
        }
        description="Hyperscale data centers cannot run on intermittent renewables alone. We don't pretend otherwise. Our sustainability strategy is the honest one: a hybrid model with the technical levers and contractual structures to keep improving against measurable annual targets."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">The honest position</p>
              <h2 className="font-display text-h2 text-bone gradient-text">No greenwashing.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-body-lg text-mist">
                Most data center sustainability marketing is a creative-writing exercise. Carbon-neutral claims rest on offset purchases that don&rsquo;t reduce emissions. PPAs are signed for capacity that won&rsquo;t come online for years. PUE numbers are reported for the most efficient hall and presented as a portfolio average. We have decided not to participate in that genre.
              </p>
              <p className="mt-6 text-body-lg text-mist">
                Our position is straightforward: hyperscale data centers in 2026 cannot run on intermittent renewables alone. The KSA grid is what it is, and improving from here requires a multi-year program of technical efficiency, AI-driven optimization, and structural renewable PPA contracting that compounds against reported baselines. We measure ourselves against the baseline. We report annually. We improve year over year.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="midnight">
        <SectionHeading eyebrow="The technical levers" title="The actual list of things we are doing." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
          {levers.map((l) => {
            const Icon = l.Icon
            return (
              <div key={l.title} className="bg-obsidian p-7">
                <Icon className="h-5 w-5 text-sand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 font-display text-body-lg font-semibold text-bone">{l.title}</h3>
                <p className="mt-3 text-body-sm text-mist">{l.body}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Targets and timeline"
          title="What we&rsquo;re committing to."
          description="Annual targets we report against publicly. We update the tracking page each fiscal year."
        />
        <Reveal>
          <div className="mt-12 overflow-hidden rounded-lg border border-steel bg-midnight">
            <table className="w-full">
              <thead className="border-b border-steel bg-midnight">
                <tr>
                  <th className="px-6 py-4 text-left text-caption uppercase text-mist">Metric</th>
                  <th className="px-6 py-4 text-left text-caption uppercase text-mist">Current state</th>
                  <th className="px-6 py-4 text-left text-caption uppercase text-sand">Target by 2029</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-steel">
                {targets.map((t) => (
                  <tr key={t.metric}>
                    <td className="px-6 py-4 text-body-sm font-medium text-bone">{t.metric}</td>
                    <td className="px-6 py-4 text-body-sm text-mist">{t.current}</td>
                    <td className="px-6 py-4 text-body-sm text-sand">{t.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <Section tone="midnight">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Award className="h-8 w-8 text-sand" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-h3 text-bone">LEED-aligned design</h3>
              <p className="mt-4 text-body-lg text-mist">
                All new construction designed to LEED standards. Materials sourcing, embodied carbon, and post-construction operations all factored against LEED submission requirements.
              </p>
            </div>
            <div>
              <Leaf className="h-8 w-8 text-sand" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-h3 text-bone">Vision 2030 alignment</h3>
              <p className="mt-4 text-body-lg text-mist">
                Sustainability targets aligned to the Kingdom&rsquo;s Vision 2030 framework. Annual reporting against the relevant Vision 2030 program offices, with public progress disclosure.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <FinalCTA />
    </>
  )
}
