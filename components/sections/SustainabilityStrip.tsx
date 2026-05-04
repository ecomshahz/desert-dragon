import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Droplets, Leaf, Cpu, Award } from 'lucide-react'

const tiles = [
  { Icon: Cpu, value: '1.15', label: 'Target PUE across portfolio' },
  { Icon: Droplets, value: 'Near-zero', label: 'Water consumption (immersion halls)' },
  { Icon: Leaf, value: '−30%', label: 'Power reduction from AI workload balancing' },
  { Icon: Award, value: 'LEED', label: 'Aligned design across all five sites' },
]

export function SustainabilityStrip() {
  return (
    <Section>
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-5">Sustainability</p>
          <h2 className="font-display text-h2 text-bone gradient-text">
            Pragmatic sustainability. Measurable progress.
          </h2>
          <p className="mt-6 text-body-lg text-mist">
            Closed-loop cooling. Free-air optimization where viable. Hot-aisle containment. AI-driven workload balancing reducing power load by 30%. Carbon footprint monitoring rolling out across all sites by 2029, with continuous improvement aligned to Vision 2030 sustainability targets.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2">
            {tiles.map((tile) => {
              const Icon = tile.Icon
              return (
                <div key={tile.label} className="bg-obsidian p-6">
                  <Icon className="h-5 w-5 text-sand" strokeWidth={1.5} aria-hidden="true" />
                  <div className="mt-4 font-display text-h3 text-bone">{tile.value}</div>
                  <div className="mt-2 text-body-sm text-mist">{tile.label}</div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
