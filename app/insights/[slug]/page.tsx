import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { articles, articleHref } from '@/lib/insights'
import { buildMetadata, SITE } from '@/lib/seo'

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles.find((a) => a.slug === params.slug)
  if (!article) return {}
  return buildMetadata({
    title: article.title,
    description: article.abstract,
    path: articleHref(article.slug),
  })
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug)
  if (!article) notFound()

  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 2)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.abstract,
    author: { '@type': 'Person', name: article.author },
    publisher: { '@type': 'Organization', name: SITE.name },
    datePublished: article.publishedAt,
    mainEntityOfPage: `${SITE.url}${articleHref(article.slug)}`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <article className="grain relative pt-32 sm:pt-40 lg:pt-44">
        <Container className="max-w-4xl pb-16 lg:pb-24">
          <Link href="/insights" className="inline-flex items-center gap-2 text-body-sm text-mist transition-colors hover:text-sand">
            <ArrowLeft className="h-4 w-4" /> All insights
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-caption uppercase">
            <span className="rounded-sm border border-sand/30 bg-sand/[0.06] px-2.5 py-1 text-sand">{article.category}</span>
            <span className="flex items-center gap-1.5 text-mist">
              <Calendar className="h-3 w-3" /> {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5 text-mist">
              <Clock className="h-3 w-3" /> {article.readingTime} min read
            </span>
          </div>

          <h1 className="mt-6 font-display text-[36px] leading-[1.1] text-bone sm:text-[48px] lg:text-[60px]">
            {article.title}
          </h1>

          <div className="mt-10 flex items-center gap-4 border-y border-steel py-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand/15 font-display text-body-sm text-sand">
              {article.author
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div>
              <div className="text-body-sm font-medium text-bone">{article.author}</div>
              {article.authorTitle && <div className="text-caption uppercase text-mist">{article.authorTitle}</div>}
            </div>
          </div>

          <div className="prose mt-12 max-w-none">
            <p className="text-body-lg text-mist">{article.abstract}</p>
            <hr className="my-10 border-steel" />
            <p className="text-body-lg text-mist">
              {/* TODO: Replace with full article body. The abstracts above are production-quality; the full bodies should be authored by the bylined leader and edited by editorial. */}
              The full body of this article is part of the editorial pipeline. We publish on a fortnightly cadence, with each piece authored by the named leader, edited internally, and reviewed against our editorial standards before publication. To request advance access to a draft, or to discuss a specific topic with the author, contact <a href="/contact?intent=press" className="text-sand hover:text-amber">our communications team</a>.
            </p>
            <p className="mt-6 text-body-lg text-mist">
              The themes covered in this piece — the technical, economic, and operational realities of building hyperscale AI infrastructure in the Kingdom — are subjects we cover continuously across the Insights stream. For the most current thinking, browse the <Link href="/insights" className="text-sand hover:text-amber">full Insights index</Link>, or subscribe via the contact form to receive new pieces directly.
            </p>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Section tone="midnight">
          <h2 className="font-display text-h3 text-bone">Related reading</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={articleHref(r.slug)} className="group rounded-lg border border-steel bg-midnight p-7 transition-colors hover:border-sand/40 hover:bg-graphite">
                <span className="text-caption uppercase text-sand">{r.category}</span>
                <h3 className="mt-3 font-display text-h4 text-bone group-hover:text-sand">{r.title}</h3>
                <p className="mt-3 text-body-sm text-mist">{r.abstract.slice(0, 140)}...</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <FinalCTA />
    </>
  )
}
