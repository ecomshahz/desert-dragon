import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, Download, Mail } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Press & Media',
  description:
    'Press releases, executive interviews, and media kit for Desert Dragon Data Centers. Press inquiries answered within one business day.',
  path: '/company/press',
})

const releases = [
  {
    date: '2026-04-30',
    title: "Desert Dragon featured at Data Center Nation 2026: Inside the Kingdom's hyperscale buildout",
    summary: 'Khurram Shah delivers keynote on the AI-native data center thesis behind Desert Dragon\'s 187 MW commitment.',
  },
  {
    date: '2026-03-22',
    title: 'Desert Dragon issues third Uptime Tier III certification in 18 months',
    summary: "Riyadh flagship facility achieves Tier III Operations certification, completing the Design–Constructed Facility–Operations triple.",
  },
  {
    date: '2026-02-14',
    title: 'Desert Dragon launches dedicated AI compute service with H100 immersion clusters',
    summary: 'GPU-as-a-service offering goes live, with reserved and on-demand cluster capacity from 8 to 1,024+ GPUs.',
  },
  {
    date: '2026-01-20',
    title: 'Desert Dragon expands board with Tobias Hooton appointment',
    summary: 'Tobias joins as board advisor focused on market strategy and competitive positioning.',
  },
  {
    date: '2025-12-08',
    title: 'Desert Dragon signs MoU with regional carrier for cross-connect ecosystem expansion',
    summary: 'Multi-year carrier interconnect agreement deepens Desert Dragon\'s carrier-neutral MMR position.',
  },
  {
    date: '2025-11-15',
    title: 'Desert Dragon commits 187 MW to the Kingdom\'s data center buildout',
    summary: 'Total committed capacity reaches 187 MW following completion of capacity-planning review for next two facilities.',
  },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Press & Media"
        title={
          <>
            News from
            <br />
            <span className="sand-text">the operating floor.</span>
          </>
        }
        description="Press releases, executive interviews, and media resources. For press inquiries, contact our communications team — we respond within one business day."
        primaryCta={{ label: 'Press Contact', href: '/contact?intent=press' }}
      />

      <Section>
        <SectionHeading
          eyebrow="Featured"
          title="Inside the Kingdom&rsquo;s hyperscale buildout."
          description="Desert Dragon at Data Center Nation 2026 — the most-discussed session of the conference."
        />
        <Reveal>
          <div className="mt-10 rounded-lg border border-steel bg-midnight p-8 lg:p-12">
            <div className="flex items-center gap-2 text-caption uppercase text-sand">
              <Calendar className="h-3.5 w-3.5" /> 30 April 2026 · Data Center Nation
            </div>
            <h3 className="mt-5 font-display text-h2 text-bone gradient-text">
              &ldquo;The Kingdom isn&rsquo;t building data centers. It&rsquo;s building the platform underneath the next economic decade.&rdquo;
            </h3>
            <p className="mt-6 max-w-3xl text-body-lg text-mist">
              CEO Khurram Shah&rsquo;s keynote walked through the technical architecture behind the 187 MW commitment, the engineering rationale for going immersion-first, and the operating discipline behind the Kingdom&rsquo;s first triple-Tier-III certification track.
            </p>
            <Link href="/insights/inside-our-187-mw-buildout" className="mt-8 inline-flex items-center gap-2 text-body font-medium text-sand transition-colors hover:text-amber">
              Read the full session writeup
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Section>

      <Section tone="midnight">
        <SectionHeading eyebrow="Press releases" title="Recent announcements." />
        <div className="mt-12 grid gap-3">
          {releases.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.03}>
              <article className="grid gap-4 rounded-lg border border-steel bg-midnight p-6 sm:grid-cols-12 sm:items-center">
                <div className="text-caption uppercase text-sand sm:col-span-2">{r.date}</div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-body-lg font-semibold text-bone">{r.title}</h3>
                  <p className="mt-2 text-body-sm text-mist">{r.summary}</p>
                </div>
                <div className="sm:col-span-1 sm:text-right">
                  <Link href="/contact?intent=press" className="inline-flex items-center gap-2 text-body-sm font-medium text-sand hover:text-amber">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-lg border border-steel bg-midnight p-8">
              <Download className="h-6 w-6 text-sand" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-h4 text-bone">Media kit</h3>
              <p className="mt-3 text-body text-mist">
                Logo files (light and dark), brand color palette, executive headshots, facility photography, and brand guidelines.
              </p>
              <Link href="/contact?intent=press&request=media-kit" className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand hover:text-amber">
                Request media kit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-steel bg-midnight p-8">
              <Mail className="h-6 w-6 text-sand" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-h4 text-bone">Press contact</h3>
              <p className="mt-3 text-body text-mist">
                For interviews, on-record briefings, conference engagements, or written-piece input, our communications team responds within one business day.
              </p>
              <a href="mailto:press@dragon-datacenter.com" className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand hover:text-amber">
                press@dragon-datacenter.com
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <FinalCTA />
    </>
  )
}
