'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const bars = [
  { label: 'Traditional DC', value: 8, percent: 8, tone: 'mist' },
  { label: 'Modern DC', value: 20, percent: 20, tone: 'amber' },
  { label: 'Desert Dragon', value: 100, percent: 100, tone: 'sand' },
]

export function ProblemStatement() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <Section tone="midnight">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-5">The thermal ceiling</p>
          <h2 className="font-display text-h2 text-bone">
            Air-cooled data centers can&rsquo;t host the AI era.
          </h2>
          <p className="mt-7 text-body-lg text-mist">
            NVIDIA H100s draw 700W. B200s draw 1,000W+. A single AI training rack now exceeds 100 kW &mdash; eight times what a traditional data center was built for. The hyperscale playbook is being rewritten in real time, and the Kingdom needs infrastructure built for what comes next, not what came before.
          </p>
          <ul className="mt-8 space-y-3 text-body text-mist spec-list">
            <li>Standard hot-aisle containment caps thermally near 20 kW per rack.</li>
            <li>Dense GPU clusters require dielectric or cold-plate fluid management.</li>
            <li>Retrofitting an air hall to liquid is six to eighteen months of disruption.</li>
            <li>Building wrong costs more than building twice.</li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div ref={ref} className="rounded-lg border border-steel bg-midnight p-8 lg:p-10">
            <div className="mb-8 flex items-end justify-between">
              <span className="text-caption uppercase text-mist">Rack power density</span>
              <span className="text-caption uppercase text-mist">kW per rack</span>
            </div>
            <div className="space-y-7">
              {bars.map((bar, i) => (
                <div key={bar.label}>
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-body-sm text-bone">{bar.label}</span>
                    <span
                      className={`font-display text-h4 ${
                        bar.tone === 'sand' ? 'text-sand' : bar.tone === 'amber' ? 'text-amber' : 'text-mist'
                      }`}
                    >
                      {bar.value} kW
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-obsidian">
                    <motion.div
                      className={`h-full rounded-full ${
                        bar.tone === 'sand'
                          ? 'bg-gradient-to-r from-sand to-amber'
                          : bar.tone === 'amber'
                          ? 'bg-amber/60'
                          : 'bg-mist/40'
                      }`}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.percent}%` } : { width: 0 }}
                      transition={{ duration: 1.2, delay: 0.3 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-steel pt-6 text-body-sm text-mist">
              Our immersion platform supports up to 100 kW/rack today, with thermal headroom for the next two GPU generations.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
