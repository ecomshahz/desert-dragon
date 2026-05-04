import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Droplets, Thermometer, Gauge, Recycle, Wrench, Cpu, ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SpecTable } from '@/components/sections/SpecTable'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Immersion Cooling',
  description:
    'Single-phase dielectric immersion cooling, certified Tier III. Up to 100 kW per rack. PUE 1.05. Zero water consumption. The Kingdom’s first commercially available immersion platform.',
  path: '/platform/immersion-cooling',
})

const specs = [
  { label: 'Cooling fluid', value: 'Single-phase dielectric' },
  { label: 'Rack density', value: 'Up to 100 kW' },
  { label: 'Annualized PUE', value: '1.05–1.08' },
  { label: 'Water consumption', value: 'Zero (closed loop)' },
  { label: 'Heat reuse', value: 'Available on request' },
  { label: 'Certifications', value: 'Uptime Tier III · ASHRAE-aligned' },
  { label: 'Maintenance window', value: 'Live-serviceable pods' },
  { label: 'Pod sizes', value: '24U · 48U' },
  { label: 'Compatible hardware', value: 'NVIDIA H100/H200/B200, AMD MI300, custom ASIC' },
]

const components = [
  { Icon: Droplets, name: 'Pod tank', body: 'Sealed dielectric reservoir housing the submerged compute. Stainless construction, leak-detected.' },
  { Icon: Recycle, name: 'Coolant Distribution Unit', body: 'Pumps and circulates dielectric through the pod and out to the heat exchanger.' },
  { Icon: Thermometer, name: 'Heat exchanger', body: 'Transfers heat from the dielectric loop to the facility chilled-water loop. Plate-and-frame, redundant.' },
  { Icon: Cpu, name: 'Submerged compute', value: 'Submerged compute', body: 'Servers operate fully submerged, fans removed, with thermal envelope unconstrained by air boundary layers.' },
  { Icon: Gauge, name: 'Telemetry', body: 'Temperature, flow, conductivity, and leak sensors stream into Finblade for predictive maintenance.' },
  { Icon: Wrench, name: 'Dry disconnect service port', body: 'Live-service interface lets technicians lift, service, and reseat servers without draining the pod.' },
]

export default function ImmersionPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform · Immersion Cooling"
        title={
          <>
            Liquid logic for the
            <br />
            <span className="sand-text">GPU era.</span>
          </>
        }
        description="Single-phase dielectric immersion cooling, certified Tier III. The Kingdom's first commercially available immersion platform — engineered for racks the air-cooled world can't touch."
        primaryCta={{ label: 'Reserve Pod Capacity', href: '/contact?intent=sales&product=immersion' }}
        secondaryCta={{ label: 'Download Technical Brief', href: '/contact?intent=brief&product=immersion' }}
        visual={
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-steel">
            <Image
              src="/images/facility-immersion.svg"
              alt="Immersion cooling tank with submerged GPU servers"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            {/* TODO: Replace with production photography */}
          </div>
        }
      />

      {/* The Physics */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">The physics</p>
              <h2 className="font-display text-h2 text-bone gradient-text">Why dielectric fluid solves what air cannot.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-body-lg text-mist">
                Dielectric coolants conduct heat 1,200&times; more efficiently than air. By submerging compute hardware in a non-conductive thermal fluid, we eliminate fans, hot spots, and the thermal throttling that caps GPU performance. The result: rack densities up to 100 kW, PUE values approaching 1.05, and zero evaporative water consumption.
              </p>
              <ul className="mt-8 space-y-4 text-body text-mist spec-list">
                <li><strong className="text-bone">No fans.</strong> No moving parts inside the pod means lower failure surface and quieter halls.</li>
                <li><strong className="text-bone">No hot spots.</strong> The thermal envelope is uniform across the rack — every chip sees the same temperature.</li>
                <li><strong className="text-bone">No throttling.</strong> GPUs run at sustained boost clocks that air-cooled environments cannot maintain.</li>
                <li><strong className="text-bone">No water.</strong> Closed-loop dielectric circulation eliminates evaporative consumption entirely.</li>
                <li><strong className="text-bone">Less power.</strong> Cooling overhead drops from ~30% of facility load to ~5%.</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Spec table */}
      <Section tone="midnight">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Technical specifications"
              title="What you're committing to."
              description="Production specifications across active immersion deployments in our Riyadh and Olaya facilities."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <SpecTable specs={specs} title="Immersion · Production Specs" />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Pod architecture */}
      <Section>
        <SectionHeading
          eyebrow="Pod architecture"
          title="Inside an immersion pod."
          description="The mechanical and instrumentation system designed around the submerged compute envelope."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
          {components.map((c) => {
            const Icon = c.Icon
            return (
              <div key={c.name} className="bg-obsidian p-7">
                <Icon className="h-5 w-5 text-sand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 font-display text-body-lg font-semibold text-bone">{c.name}</h3>
                <p className="mt-3 text-body-sm text-mist">{c.body}</p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Use cases */}
      <Section tone="midnight">
        <SectionHeading
          eyebrow="Use cases"
          title="Where immersion is the right answer."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'AI training cluster deployments',
              body: 'Dense H100/H200/B200 pods for foundation-model and large-scale fine-tuning workloads. Sustained boost clocks, zero throttling.',
              href: '/solutions/ai-compute',
            },
            {
              title: 'Edge AI inference',
              body: 'Compact, high-density pods for inference workloads where latency, density, and TCO all matter simultaneously.',
              href: '/solutions/edge',
            },
            {
              title: 'High-density HPC research',
              body: 'Dense FP64 compute for genomics, materials science, computational fluid dynamics, and other research-grade HPC.',
              href: '/industries/healthcare',
            },
          ].map((u, i) => (
            <Reveal key={u.title} delay={i * 0.1}>
              <Link href={u.href} className="group flex h-full flex-col rounded-lg border border-steel bg-midnight p-7 transition-all duration-300 hover:border-sand/40 hover:bg-graphite">
                <h3 className="font-display text-h4 text-bone">{u.title}</h3>
                <p className="mt-4 flex-1 text-body text-mist">{u.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand">
                  Explore the solution
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Engineering quote */}
      <Section>
        <Reveal>
          <figure className="mx-auto max-w-4xl rounded-lg border border-steel bg-midnight p-10 lg:p-14">
            <blockquote className="font-display text-h3 text-bone">
              &ldquo;We didn&rsquo;t retrofit immersion onto an air-cooled hall. We engineered the entire facility envelope &mdash; power, plumbing, fire suppression, monitoring &mdash; for liquid from day one.&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-steel pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sand/15 font-display text-body-sm text-sand">AM</div>
              <div>
                <div className="text-body-sm font-medium text-bone">Ahmad Mansour</div>
                <div className="text-caption uppercase text-mist">Executive Director, Engineering</div>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </Section>

      {/* Comparison */}
      <Section tone="midnight">
        <SectionHeading
          eyebrow="Cooling comparison"
          title="Air vs. DTC vs. Immersion."
          description="A side-by-side of the three cooling architectures we operate."
        />
        <Reveal>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="border-b border-steel">
                  <th className="px-6 py-4 text-left text-caption uppercase text-mist">Dimension</th>
                  <th className="px-6 py-4 text-left text-caption uppercase text-mist">Air-cooled</th>
                  <th className="px-6 py-4 text-left text-caption uppercase text-mist">Direct-to-Chip</th>
                  <th className="px-6 py-4 text-left text-caption uppercase text-sand">Immersion</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Max rack density', '20 kW', '80 kW', '100 kW'],
                  ['Annualized PUE', '1.30', '1.12', '1.06'],
                  ['Water consumption', 'Moderate', 'Partial loop', 'Zero'],
                  ['Deployment complexity', 'Low', 'Medium', 'High (engineered)'],
                  ['GPU support', 'A100 / L40', 'H100 / H200', 'H100 / H200 / B200'],
                  ['Acoustic profile', 'Loud', 'Moderate', 'Silent'],
                ].map(([dim, a, d, i]) => (
                  <tr key={dim} className="border-b border-steel/60">
                    <td className="px-6 py-4 text-body-sm font-medium text-bone">{dim}</td>
                    <td className="px-6 py-4 text-body-sm text-mist">{a}</td>
                    <td className="px-6 py-4 text-body-sm text-mist">{d}</td>
                    <td className="px-6 py-4 text-body-sm text-sand">{i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <FinalCTA />
    </>
  )
}
