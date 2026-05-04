import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'Privacy Policy for Desert Dragon Data Centers. How we collect, use, and protect personal information.',
  path: '/legal/privacy',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Desert Dragon Data Centers collects, uses, and protects personal information. Aligned to KSA Personal Data Protection Law (PDPL) and applicable cross-border frameworks."
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-8 text-body text-mist">
            <p className="text-caption uppercase">Last updated: 1 May 2026</p>

            <Block title="1. Scope">
              This Privacy Policy describes how Desert Dragon Data Centers (&ldquo;Desert Dragon,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, uses, and discloses personal information. It applies to information collected through dragon-datacenter.com, related digital properties, and the customer engagements we conduct.
            </Block>
            <Block title="2. Personal information we collect">
              We collect contact information (name, company, role, email, phone, country) provided by you in inquiry forms, business cards exchanged at events, or through direct conversation. For customers, we also process operational telemetry, billing identifiers, and access records relevant to colocation and AI compute services.
            </Block>
            <Block title="3. How we use it">
              We use personal information to respond to inquiries, deliver and operate contracted services, fulfil regulatory obligations (NCA, SAMA, sector-specific frameworks), and operate the security and compliance posture our customers expect. We do not sell personal information.
            </Block>
            <Block title="4. Lawful basis">
              We process personal information on the basis of legitimate business interest, contractual necessity, legal obligation, and explicit consent where required.
            </Block>
            <Block title="5. Data residency">
              Personal information collected through this site and customer operational data are KSA-resident by default. Cross-border transfers, where they occur, are conducted under appropriate safeguards in line with PDPL requirements.
            </Block>
            <Block title="6. Retention">
              We retain personal information only for as long as needed for the purposes for which it was collected, plus any retention required by law or contract.
            </Block>
            <Block title="7. Your rights">
              Subject to applicable law, you have the right to access, correct, delete, or restrict our processing of your personal information. Requests can be made by contacting privacy@dragon-datacenter.com.
            </Block>
            <Block title="8. Security">
              We operate against ISO 27001 controls and the NCA cybersecurity framework. No system is impenetrable, but we apply the operating discipline our customers expect us to.
            </Block>
            <Block title="9. Cookies">
              Our site uses essential cookies for navigation and analytics cookies for measuring engagement. We do not use advertising cookies. See our cookie banner for choices.
            </Block>
            <Block title="10. Contact">
              For privacy questions or rights requests: <a href="mailto:privacy@dragon-datacenter.com" className="text-sand hover:text-amber">privacy@dragon-datacenter.com</a>.
            </Block>
            <Block title="11. Changes">
              We may update this Privacy Policy from time to time. Material changes will be communicated through the site banner and/or by direct notice to active customers.
            </Block>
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
