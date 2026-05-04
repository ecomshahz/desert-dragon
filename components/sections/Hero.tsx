'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'

const metrics = [
  { value: '187', unit: 'MW', label: 'Deployed + committed' },
  { value: '7,000+', unit: '', label: 'High-density racks' },
  { value: '65–100', unit: 'kW', label: 'Per rack' },
  { value: '99.982', unit: '%', label: 'Guaranteed uptime' },
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100vh] items-center overflow-hidden pt-20">
      {/* Soft brand-tinted gradient backdrop */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,85,28,0.08),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(0,44,71,0.06),transparent_50%)]"
        aria-hidden="true"
      />
      {/* Faint topographic grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,85,28,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,85,28,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />

      {/* Optional video — opacity reduced for light theme. Falls back to background gradient. */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08] mix-blend-multiply"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-fallback.svg"
        preload="metadata"
        aria-hidden="true"
      >
        {/* TODO: Replace with production hero loop */}
        <source src="/video/hero-loop.mp4" type="video/mp4" />
      </video>

      <Container className="relative z-10 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge tone="sand">Kingdom of Saudi Arabia · Licensed Operator</Badge>
        </motion.div>

        <motion.h1
          className="mt-8 max-w-4xl font-display text-[44px] leading-[1.05] tracking-tight text-bone sm:text-[64px] lg:text-[80px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          The Kingdom&rsquo;s
          <br />
          <span className="sand-text">AI Compute Backbone.</span>
        </motion.h1>

        <motion.p
          className="mt-8 max-w-prose text-body-lg text-mist"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Tier III-certified immersion and direct-to-chip cooling. 187 megawatts. Engineered from silicon up for the GPUs that will train Saudi Arabia&rsquo;s future.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/contact?intent=sales"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-sand px-7 text-body-lg font-medium text-white shadow-[0_8px_24px_-8px_rgba(0,85,28,0.4)] transition-all duration-200 hover:bg-amber"
          >
            Reserve Capacity
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/tour"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-md border border-steel bg-obsidian px-7 text-body-lg font-medium text-bone transition-all duration-200 hover:border-sand hover:text-sand"
          >
            <PlayCircle className="h-5 w-5" />
            Take the 360° Tour
          </Link>
        </motion.div>

        {/* Metric strip */}
        <motion.div
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-steel bg-steel sm:mt-28 lg:grid-cols-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {metrics.map((m) => (
            <div key={m.label} className="bg-obsidian px-6 py-7">
              <div className="flex items-center gap-2.5">
                <span className="pulse-dot" aria-hidden="true" />
                <span className="text-caption uppercase text-mist">{m.label}</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-h3 text-bone lg:text-[40px] lg:leading-[44px]">{m.value}</span>
                {m.unit && <span className="text-body-sm font-medium text-sand">{m.unit}</span>}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
