import Link from 'next/link'
import { Brain, Zap, Globe, LineChart, Microscope, Lock, ArrowUpRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const workloads = [
  { Icon: Brain, title: 'LLM Training Clusters', body: 'Up to 100 kW immersion racks for H100/H200/B200 multi-thousand-GPU pods.', href: '/solutions/ai-compute' },
  { Icon: Zap, title: 'GPU Inference at Scale', body: 'Direct-to-chip cooled racks with sub-millisecond intra-rack networking.', href: '/solutions/ai-compute' },
  { Icon: Globe, title: 'Sovereign Cloud Regions', body: 'Air-gapped, Saudi-cleared regions for sovereign hyperscaler deployments.', href: '/solutions/sovereign' },
  { Icon: LineChart, title: 'High-Frequency Trading', body: 'Sub-microsecond cross-connects to regional exchanges with 2N power.', href: '/industries/financial-services' },
  { Icon: Microscope, title: 'Genomics & Drug Discovery', body: 'Dense compute for protein folding, simulation, and parallel HPC workloads.', href: '/industries/healthcare' },
  { Icon: Lock, title: 'Government Mission Systems', body: 'NCA-aligned secure enclaves with classified-tier access controls.', href: '/industries/government-defense' },
]

export function Workloads() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Workloads at home in our halls"
        title="Built for the workloads that matter."
        description="If your workload demands density, determinism, or sovereignty — Desert Dragon is the only purpose-built platform for it in the Kingdom."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
        {workloads.map((w, i) => {
          const Icon = w.Icon
          return (
            <Reveal key={w.title} delay={i * 0.05}>
              <Link
                href={w.href}
                className="group relative block h-full bg-obsidian p-7 transition-colors hover:bg-graphite"
              >
                <Icon className="h-6 w-6 text-sand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 font-display text-h4 text-bone">{w.title}</h3>
                <p className="mt-3 text-body-sm text-mist">{w.body}</p>
                <ArrowUpRight className="absolute right-7 top-7 h-4 w-4 text-mist opacity-0 transition-all duration-300 group-hover:opacity-100" />
              </Link>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
