import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden border-y border-steel bg-midnight py-24 sm:py-32 lg:py-40">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,85,28,0.08),transparent_60%),radial-gradient(ellipse_at_top_left,rgba(0,44,71,0.05),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,85,28,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,85,28,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-h1 text-bone sm:text-[64px] sm:leading-[1.05]">
              Capacity is being committed daily.
              <br />
              <span className="sand-text">Reserve yours.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-body-lg text-mist">
              Tour the facility. Talk to engineering. Get a precision quote. We respond to qualified inquiries within one business day.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact?intent=sales"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-sand px-7 text-body-lg font-medium text-white shadow-[0_8px_24px_-8px_rgba(0,85,28,0.4)] transition-colors hover:bg-amber"
              >
                Reserve Capacity
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact?intent=tour"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-md border border-steel bg-obsidian px-7 text-body-lg font-medium text-bone transition-colors hover:border-sand hover:text-sand"
              >
                <MapPin className="h-5 w-5" />
                Schedule a Site Tour
              </Link>
            </div>
            <p className="mt-8 text-caption uppercase text-mist">
              Olaya District, Riyadh · Open for tours by appointment
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
