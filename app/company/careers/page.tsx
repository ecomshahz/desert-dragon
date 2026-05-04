import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin, Briefcase } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Careers',
  description:
    'Join the team building the Kingdom\'s AI compute backbone. Open roles across operations, engineering, network, security, and project management.',
  path: '/company/careers',
})

const roles = [
  { title: 'Data Center Operations Engineer', team: 'Operations', location: 'Riyadh', type: 'Full-time', body: 'Run the live operating floor. Power, environmental, mechanical systems. 12-hour rotation.' },
  { title: 'Network Engineer — AI Fabric', team: 'Network', location: 'Riyadh', type: 'Full-time', body: 'Design and operate the InfiniBand and RoCE fabrics behind the AI compute platform.' },
  { title: 'Site Reliability Engineer', team: 'Engineering', location: 'Riyadh / Remote', type: 'Full-time', body: 'Own the reliability of Finblade and the customer-facing dashboards. Production-engineering bar.' },
  { title: 'Mechanical Engineer — Cooling', team: 'Engineering', location: 'Riyadh', type: 'Full-time', body: 'Design and commission immersion and DTC cooling systems. Live-service operations.' },
  { title: 'Electrical Engineer — Power Distribution', team: 'Engineering', location: 'Riyadh', type: 'Full-time', body: 'Medium-voltage distribution, UPS topology, generator commissioning. Tier III certification work.' },
  { title: 'Security Officer — Sovereign Tier', team: 'Security', location: 'Riyadh', type: 'Full-time', body: 'Cleared physical security operator for sovereign-tier facilities. Saudi nationals preferred.' },
  { title: 'Facility Manager', team: 'Operations', location: 'Riyadh / Jeddah', type: 'Full-time', body: 'Run a single facility end-to-end. P&L, customer relationships, operational excellence.' },
  { title: 'Project Manager — Construction', team: 'Construction', location: 'Riyadh', type: 'Full-time', body: 'Build-to-suit construction PMO for hyperscale customers. Milestone management.' },
  { title: 'Account Executive — Hyperscale Sales', team: 'Commercial', location: 'Riyadh / Dubai', type: 'Full-time', body: 'Hyperscale procurement engagement. Relationships with global cloud operators entering the Kingdom.' },
  { title: 'Solutions Architect — AI Compute', team: 'Engineering', location: 'Riyadh / Remote', type: 'Full-time', body: 'Design GPU cluster architectures for customer training and inference workloads.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Build what the Kingdom is going to
            <br />
            <span className="sand-text">depend on.</span>
          </>
        }
        description="A career at Desert Dragon is a position on a small team that has decided to build the foundational platform underneath the next decade of Saudi economic transformation. We hire for engineering depth, operating discipline, and the resilience required to do generational work on a tight timeline."
        primaryCta={{ label: 'Browse Open Roles', href: '#roles' }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">Why work here</p>
              <h2 className="font-display text-h2 text-bone gradient-text">Generational work, on schedule.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-body-lg text-mist">
                The Kingdom is building infrastructure that will define what the Saudi economy can do for the next 30 years. Desert Dragon is a small, senior team building the data infrastructure layer of that transformation. The work is technically serious, the timeline is real, and the impact is measured in the quality of the platform that the next decade of Saudi technology builds on.
              </p>
              <p className="mt-6 text-body-lg text-mist">
                We pay competitively, we hire from a global talent pool while prioritizing Saudi nationalization, and we run an engineering culture that takes operational discipline seriously. This is not a place to coast. It is a place to do the best work of your career.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="midnight" id="roles">
        <SectionHeading
          eyebrow="Open positions"
          title="What we&rsquo;re hiring for."
          description="A representative slate of the roles we&rsquo;re currently filling. We add to this list weekly."
        />
        <div className="mt-12 grid gap-3">
          {roles.map((role, i) => (
            <Reveal key={role.title} delay={i * 0.03}>
              <Link
                href={`/contact?intent=careers&role=${encodeURIComponent(role.title)}`}
                className="group grid gap-4 rounded-lg border border-steel bg-midnight p-6 transition-all duration-300 hover:border-sand/40 hover:bg-graphite sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <h3 className="font-display text-body-lg font-semibold text-bone group-hover:text-sand">{role.title}</h3>
                  <p className="mt-2 text-body-sm text-mist">{role.body}</p>
                </div>
                <div className="flex items-center gap-2 text-body-sm text-mist sm:col-span-2">
                  <Briefcase className="h-3.5 w-3.5" />
                  {role.team}
                </div>
                <div className="flex items-center gap-2 text-body-sm text-mist sm:col-span-2">
                  <MapPin className="h-3.5 w-3.5" />
                  {role.location}
                </div>
                <div className="text-body-sm text-mist sm:col-span-2">{role.type}</div>
                <div className="flex items-center gap-2 text-body-sm font-medium text-sand sm:col-span-1 sm:justify-end">
                  Apply <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-5">Saudi nationalization</p>
            <h2 className="font-display text-h2 text-bone gradient-text">A platform built by Saudi engineers.</h2>
            <p className="mt-6 text-body-lg text-mist">
              Saudi nationalization is not a quota we manage to. It is the operating reality of building generational infrastructure for the Kingdom. We are committed to 500–700 direct Saudi jobs at full operations, and to building the technical depth that lets Saudi engineers run every layer of this platform without external dependency.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-5">Training and partnerships</p>
            <h2 className="font-display text-h2 text-bone gradient-text">University partnerships.</h2>
            <p className="mt-6 text-body-lg text-mist">
              Desert Dragon partners with Saudi universities and technical institutes (KFUPM, KAUST, Riyadh Technical College, and others) to develop the next generation of data center operators, mechanical and electrical engineers, and network engineers. Internship and graduate-rotation programs available.
            </p>
          </Reveal>
        </div>
      </Section>

      <FinalCTA />
    </>
  )
}
