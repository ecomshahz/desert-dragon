import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { leaders } from '@/lib/leadership'

export function OperatingBench() {
  // Show executives + a couple of advisors on the homepage
  const featured = [
    ...leaders.filter((l) => l.group === 'executive').slice(0, 5),
    ...leaders.filter((l) => l.group === 'advisor').slice(0, 3),
  ]

  return (
    <Section tone="midnight">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">The operating bench</p>
          <h2 className="font-display text-h2 text-bone gradient-text">The team that&rsquo;s already done it.</h2>
          <p className="mt-6 text-body-lg text-mist">
            A leadership group with combined experience across Hydro66, Northern Data, News Corp, and 30+ years in global hyperscale infrastructure &mdash; now building it for the Kingdom.
          </p>
        </div>
        <Link
          href="/company/leadership"
          className="inline-flex items-center gap-2 self-start text-body font-medium text-sand transition-colors hover:text-amber lg:self-end"
        >
          Meet the full bench
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="-mx-5 mt-12 sm:-mx-6 lg:-mx-8">
        <div className="overflow-x-auto px-5 sm:px-6 lg:px-8">
          <ul className="flex w-max gap-4">
            {featured.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.05} className="w-[280px] flex-shrink-0 sm:w-[320px]">
                <Link
                  href="/company/leadership"
                  className="group block h-full rounded-lg border border-steel bg-midnight p-7 transition-all duration-300 hover:border-sand/40 hover:bg-graphite"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sand/20 to-ember/20 text-sand">
                    <span className="font-display text-h4">
                      {leader.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-body-lg font-semibold text-bone">{leader.name}</h3>
                  <p className="mt-1 text-body-sm text-mist">{leader.title}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {leader.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-steel bg-obsidian px-2 py-0.5 text-caption uppercase text-mist"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand transition-colors group-hover:text-amber">
                    View profile
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
