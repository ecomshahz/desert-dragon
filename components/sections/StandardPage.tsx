import Image from 'next/image'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SpecTable } from '@/components/sections/SpecTable'
import { FinalCTA } from '@/components/sections/FinalCTA'
import type { ReactNode } from 'react'

export interface StandardPageData {
  hero: {
    eyebrow: string
    title: ReactNode
    description: string
    primaryCta?: { label: string; href: string }
    secondaryCta?: { label: string; href: string }
    image?: string
    imageAlt?: string
  }
  intro?: {
    eyebrow: string
    title: string
    body: string
    bullets?: string[]
  }
  specs?: {
    title?: string
    eyebrow?: string
    heading?: string
    description?: string
    items: { label: string; value: string }[]
  }
  features?: {
    eyebrow: string
    title: string
    description?: string
    items: { Icon: LucideIcon; title: string; body: string }[]
  }
  cards?: {
    eyebrow: string
    title: string
    description?: string
    items: { title: string; body: string; href?: string }[]
  }
  quote?: {
    text: string
    name: string
    title: string
    initials: string
  }
}

export function StandardPage({ data }: { data: StandardPageData }) {
  return (
    <>
      <PageHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        description={data.hero.description}
        primaryCta={data.hero.primaryCta}
        secondaryCta={data.hero.secondaryCta}
        visual={
          data.hero.image ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-steel">
              <Image
                src={data.hero.image}
                alt={data.hero.imageAlt ?? ''}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              {/* TODO: Replace with production photography */}
            </div>
          ) : undefined
        }
      />

      {data.intro && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow mb-5">{data.intro.eyebrow}</p>
                <h2 className="font-display text-h2 text-bone gradient-text">{data.intro.title}</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <p className="text-body-lg text-mist">{data.intro.body}</p>
                {data.intro.bullets && (
                  <ul className="mt-8 space-y-3 text-body text-mist spec-list">
                    {data.intro.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          </div>
        </Section>
      )}

      {data.specs && (
        <Section tone="midnight">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={data.specs.eyebrow ?? 'Technical specifications'}
                title={data.specs.heading ?? "What you're committing to."}
                description={data.specs.description}
              />
            </div>
            <div className="lg:col-span-7">
              <Reveal>
                <SpecTable specs={data.specs.items} title={data.specs.title} />
              </Reveal>
            </div>
          </div>
        </Section>
      )}

      {data.features && (
        <Section>
          <SectionHeading
            eyebrow={data.features.eyebrow}
            title={data.features.title}
            description={data.features.description}
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-3">
            {data.features.items.map((f) => {
              const Icon = f.Icon
              return (
                <div key={f.title} className="bg-obsidian p-7">
                  <Icon className="h-5 w-5 text-sand" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 font-display text-body-lg font-semibold text-bone">{f.title}</h3>
                  <p className="mt-3 text-body-sm text-mist">{f.body}</p>
                </div>
              )
            })}
          </div>
        </Section>
      )}

      {data.cards && (
        <Section tone="midnight">
          <SectionHeading
            eyebrow={data.cards.eyebrow}
            title={data.cards.title}
            description={data.cards.description}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {data.cards.items.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="group flex h-full flex-col rounded-lg border border-steel bg-midnight p-7 transition-all duration-300 hover:border-sand/40 hover:bg-graphite">
                  <h3 className="font-display text-h4 text-bone">{c.title}</h3>
                  <p className="mt-4 flex-1 text-body text-mist">{c.body}</p>
                  {c.href && (
                    <Link href={c.href} className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-sand transition-colors hover:text-amber">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {data.quote && (
        <Section>
          <Reveal>
            <figure className="mx-auto max-w-4xl rounded-lg border border-steel bg-midnight p-10 lg:p-14">
              <blockquote className="font-display text-h3 text-bone">&ldquo;{data.quote.text}&rdquo;</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-steel pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sand/15 font-display text-body-sm text-sand">
                  {data.quote.initials}
                </div>
                <div>
                  <div className="text-body-sm font-medium text-bone">{data.quote.name}</div>
                  <div className="text-caption uppercase text-mist">{data.quote.title}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </Section>
      )}

      <FinalCTA />
    </>
  )
}
