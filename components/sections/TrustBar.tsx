import { Container } from '@/components/ui/Container'

const certifications = [
  'Uptime Institute Tier III · Design',
  'Tier III · Constructed Facility',
  'Tier III · Operations',
  'LEED Aligned',
  'ISO 27001',
  'SAMA Compliant',
  'NCA Cybersecurity Framework',
  'Vision 2030 Aligned',
]

export function TrustBar() {
  return (
    <section className="relative border-y border-steel bg-midnight" aria-label="Certifications">
      <Container className="py-10">
        <p className="text-center text-caption uppercase text-sand">Certified. Audited. Aligned.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {certifications.map((cert) => (
            <span
              key={cert}
              className="text-caption uppercase tracking-[0.15em] text-mist"
            >
              {cert}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}
