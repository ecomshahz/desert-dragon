import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { footerColumns } from '@/lib/navigation'
import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="relative border-t border-steel bg-midnight">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex" aria-label="Desert Dragon — Home">
              <Image src="/brand/logo-light.svg" alt="Desert Dragon" width={200} height={56} className="h-12 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-body-sm text-mist">
              The Kingdom of Saudi Arabia&rsquo;s first AI-native, immersion and direct-to-chip cooled hyperscale data center platform.
            </p>
            <ul className="mt-8 space-y-3 text-body-sm text-mist">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-sand" aria-hidden="true" />
                <span>King Fahad Road, Olaya District<br />Riyadh 11421, Kingdom of Saudi Arabia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-sand" aria-hidden="true" />
                <a href="tel:+966112000000" className="hover:text-sand">+966 11 200 0000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-sand" aria-hidden="true" />
                <a href="mailto:reservations@dragon-datacenter.com" className="hover:text-sand">reservations@dragon-datacenter.com</a>
              </li>
            </ul>
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/desert-dragon-data-centers/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-steel bg-obsidian text-mist transition-colors hover:border-sand hover:text-sand"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-caption font-semibold uppercase text-sand">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-body-sm text-mist transition-colors hover:text-sand">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-steel">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 text-body-sm text-mist sm:flex-row sm:items-center">
          <div>&copy; {new Date().getFullYear()} Desert Dragon Data Centers. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/legal/privacy" className="hover:text-sand">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-sand">Terms</Link>
            <Link href="/legal/acceptable-use" className="hover:text-sand">Acceptable Use</Link>
            <span className="hidden sm:inline">·</span>
            <span>Tier III Certified · Vision 2030 Aligned</span>
          </div>
        </Container>
      </div>
    </footer>
  )
}
