import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { ContactForm } from './ContactForm'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description:
    "Talk to the Desert Dragon team. Reservations, hyperscale wholesale, sovereign engagement, engineering consultation, press, and careers — we respond within one business day.",
  path: '/contact',
})

const channels = [
  { Icon: Mail, label: 'Email', value: 'reservations@dragon-datacenter.com', href: 'mailto:reservations@dragon-datacenter.com' },
  { Icon: Phone, label: 'Phone', value: '+966 11 200 0000', href: 'tel:+966112000000' },
  { Icon: MessageCircle, label: 'WhatsApp Business', value: '+966 11 200 0000', href: 'https://wa.me/966112000000' },
  { Icon: MapPin, label: 'Office', value: 'King Fahad Road, Olaya District, Riyadh 11421', href: 'https://maps.google.com/?q=Olaya+District+Riyadh' },
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s talk
            <br />
            <span className="sand-text">capacity.</span>
          </>
        }
        description="Tell us what you're trying to achieve. We route inquiries to the right person on the team — sales, engineering, sovereign, press, or careers — and respond within one business day."
      />

      <Section>
        <Container className="max-w-content">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <Suspense fallback={<div className="h-96 rounded-lg border border-steel bg-midnight" />}>
                <ContactForm />
              </Suspense>
            </div>
            <aside className="lg:col-span-4">
              <h2 className="font-display text-h4 text-bone">Direct channels</h2>
              <p className="mt-3 text-body-sm text-mist">For urgent inquiries or established customers.</p>
              <ul className="mt-7 space-y-5">
                {channels.map((c) => {
                  const Icon = c.Icon
                  return (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-start gap-3 rounded-md border border-steel bg-midnight p-4 transition-colors hover:border-sand/40"
                      >
                        <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-sand" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <div className="text-caption uppercase text-mist">{c.label}</div>
                          <div className="mt-1 text-body-sm font-medium text-bone group-hover:text-sand">{c.value}</div>
                        </div>
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 overflow-hidden rounded-md border border-steel">
                {/* Static map placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-graphite to-midnight">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,85,28,0.15),transparent_50%)]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <MapPin className="h-8 w-8 text-sand" strokeWidth={1.5} />
                    <p className="mt-3 text-caption uppercase text-mist">Olaya District, Riyadh</p>
                    <p className="mt-1 text-caption text-mist">24.7136° N, 46.6753° E</p>
                  </div>
                  {/* TODO: Replace with embedded Mapbox or Google Static Maps */}
                </div>
              </div>

              <div className="mt-8 rounded-md border border-sand/30 bg-sand/[0.04] p-5">
                <h3 className="font-display text-body-sm font-semibold text-sand">Sovereign inquiries</h3>
                <p className="mt-2 text-body-sm text-mist">
                  For classified or sovereign-tier engagements, please indicate &ldquo;Sovereign engagement&rdquo; above. We will arrange an initial conversation under appropriate confidentiality before proceeding.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}
