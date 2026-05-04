import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Acceptable Use Policy',
  description: 'Acceptable Use Policy for Desert Dragon Data Centers colocation, AI compute, and related services.',
  path: '/legal/acceptable-use',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Acceptable Use Policy"
        description="The conduct expected of customers using Desert Dragon colocation, AI compute, and related services. Violations may result in service suspension or termination."
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-8 text-body text-mist">
            <p className="text-caption uppercase">Last updated: 1 May 2026</p>
            <Block title="1. Scope">This Acceptable Use Policy (AUP) applies to all customers of Desert Dragon Data Centers. It supplements customer master agreements and governs the use of colocation, AI compute, network, and related services.</Block>
            <Block title="2. Lawful use">Customers shall use Desert Dragon services only for lawful purposes and in compliance with applicable Saudi law and the laws of any jurisdiction in which the customer operates or in which content originates or is delivered.</Block>
            <Block title="3. Prohibited activity">Customers shall not use Desert Dragon services to: distribute malware, conduct denial-of-service attacks, distribute child sexual abuse material, engage in unauthorized intrusion, distribute spam, or violate the intellectual property rights of others.</Block>
            <Block title="4. Resource use">Customers shall use only the resources contracted for. Power draw exceeding contracted limits, network behaviour disruptive to other tenants, and physical impact on shared infrastructure are not permitted.</Block>
            <Block title="5. Security">Customers are responsible for the security of their hosted environments above the colocation/operating boundary. Security incidents that originate from a customer environment must be reported to Desert Dragon SOC promptly.</Block>
            <Block title="6. AI compute use">Customers using AI compute services are responsible for the training data, model weights, and outputs generated using contracted GPU capacity. Customers shall not use Desert Dragon AI compute services to develop or deploy systems with the intent to cause harm in violation of applicable law.</Block>
            <Block title="7. Investigation and enforcement">Desert Dragon may investigate suspected AUP violations and may suspend service in cases involving immediate operational, legal, or security risk. Persistent or material violations may result in termination.</Block>
            <Block title="8. Reporting">Suspected AUP violations may be reported to <a href="mailto:abuse@dragon-datacenter.com" className="text-sand hover:text-amber">abuse@dragon-datacenter.com</a>.</Block>
            <Block title="9. Changes">We may update this AUP from time to time. Material changes will be communicated to active customers with reasonable notice.</Block>
          </div>
        </Container>
      </Section>
    </>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-h4 text-bone">{title}</h2>
      <p className="mt-3 text-body text-mist">{children}</p>
    </section>
  )
}
