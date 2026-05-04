import type { Metadata } from 'next'

export const SITE = {
  name: 'Desert Dragon Data Centers',
  shortName: 'Desert Dragon',
  url: 'https://dragon-datacenter.com',
  description:
    "The Kingdom of Saudi Arabia's first AI-native, immersion and direct-to-chip cooled hyperscale data center platform. Tier III certified. 187 megawatts. Sovereign by design.",
  ogImage: '/og-default.svg',
  twitter: '@DesertDragonDC',
  address: {
    streetAddress: 'King Fahad Road, Olaya District',
    addressLocality: 'Riyadh',
    postalCode: '11421',
    addressCountry: 'SA',
  },
  contact: {
    email: 'reservations@dragon-datacenter.com',
    phone: '+966 11 200 0000',
  },
}

type PageMeta = {
  title: string
  description: string
  path?: string
  image?: string
  noindex?: boolean
}

export function buildMetadata({ title, description, path = '/', image, noindex }: PageMeta): Metadata {
  const fullTitle = title === SITE.name ? title : `${title} | ${SITE.name}`
  const url = `${SITE.url}${path}`
  const ogImage = image ?? SITE.ogImage

  return {
    metadataBase: new URL(SITE.url),
    title: fullTitle,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      type: 'website',
      locale: 'en_SA',
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
      site: SITE.twitter,
    },
  }
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/logo-dark.svg`,
  description: SITE.description,
  address: {
    '@type': 'PostalAddress',
    ...SITE.address,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: SITE.contact.email,
    telephone: SITE.contact.phone,
    areaServed: 'SA',
    availableLanguage: ['English', 'Arabic'],
  },
  sameAs: ['https://www.linkedin.com/company/desert-dragon-data-centers/'],
}
