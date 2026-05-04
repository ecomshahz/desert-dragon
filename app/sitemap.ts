import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/seo'
import { articles, articleHref } from '@/lib/insights'

const staticRoutes = [
  '',
  '/platform/immersion-cooling',
  '/platform/direct-to-chip',
  '/platform/air-cooled',
  '/platform/power',
  '/platform/network',
  '/platform/finblade',
  '/solutions/hyperscale',
  '/solutions/ai-compute',
  '/solutions/sovereign',
  '/solutions/colocation',
  '/solutions/edge',
  '/solutions/disaster-recovery',
  '/industries/cloud-hyperscale',
  '/industries/government-defense',
  '/industries/financial-services',
  '/industries/healthcare',
  '/industries/energy-industrial',
  '/industries/telecommunications',
  '/company/about',
  '/company/leadership',
  '/company/sustainability',
  '/company/careers',
  '/company/press',
  '/insights',
  '/tour',
  '/calculator',
  '/contact',
  '/legal/privacy',
  '/legal/terms',
  '/legal/acceptable-use',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticEntries = staticRoutes.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : path.includes('/legal/') ? 0.3 : 0.8,
  }))

  const articleEntries = articles.map((a) => ({
    url: `${SITE.url}${articleHref(a.slug)}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticEntries, ...articleEntries]
}
