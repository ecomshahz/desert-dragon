import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service',
  description: 'Terms of Service for Desert Dragon Data Centers website and related digital properties.',
  path: '/legal/terms',
})

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The terms governing use of dragon-datacenter.com and related digital properties. Customer master agreements are governed by separately executed contracts."
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-8 text-body text-mist">
            <p className="text-caption uppercase">Last updated: 1 May 2026</p>
            <Block title="1. Acceptance">By accessing dragon-datacenter.com you agree to these Terms of Service. If you do not accept them, do not use this site.</Block>
            <Block title="2. Use of site">You agree to use this site only for lawful purposes, in compliance with applicable law and regulation, and not in a manner that could damage, disable, or impair the site or interfere with other users.</Block>
            <Block title="3. Intellectual property">All content on this site (text, graphics, logos, code) is the property of Desert Dragon Data Centers or its licensors and is protected by copyright and trademark law. You may not reproduce, distribute, or create derivative works without express written permission.</Block>
            <Block title="4. No advice">Content on this site is provided for informational purposes only. It does not constitute professional advice, an offer to contract, or a binding commitment by Desert Dragon Data Centers. Specific engagements are governed by separately executed master agreements.</Block>
            <Block title="5. Third-party links">This site may link to third-party sites. We are not responsible for the content or practices of those sites.</Block>
            <Block title="6. Disclaimers">This site is provided &ldquo;as is.&rdquo; To the maximum extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability and fitness for a particular purpose.</Block>
            <Block title="7. Limitation of liability">To the maximum extent permitted by law, Desert Dragon Data Centers shall not be liable for any indirect, incidental, consequential, or punitive damages arising from use of this site.</Block>
            <Block title="8. Governing law">These Terms are governed by the laws of the Kingdom of Saudi Arabia. Disputes shall be resolved in the courts of Riyadh.</Block>
            <Block title="9. Changes">We may update these Terms from time to time. Continued use of the site after changes constitutes acceptance.</Block>
            <Block title="10. Contact">Questions about these Terms: <a href="mailto:legal@dragon-datacenter.com" className="text-sand hover:text-amber">legal@dragon-datacenter.com</a>.</Block>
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
