import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { articles, articleHref } from '@/lib/insights'

export function InsightsPreview() {
  const featured = articles.filter((a) => a.featured).slice(0, 1)
  const recent = articles.filter((a) => !a.featured).slice(0, 2)
  const items = [...featured, ...recent]

  return (
    <Section tone="midnight">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">Insights</p>
          <h2 className="font-display text-h2 text-bone gradient-text">From the operating floor.</h2>
          <p className="mt-6 text-body-lg text-mist">
            Field reports, market analysis, and engineering briefings from the team building the Kingdom&rsquo;s AI infrastructure.
          </p>
        </div>
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 self-start text-body font-medium text-sand transition-colors hover:text-amber lg:self-end"
        >
          Browse all insights
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {items.map((article, i) => (
          <Reveal key={article.slug} delay={i * 0.1}>
            <Link
              href={articleHref(article.slug)}
              className="group flex h-full flex-col rounded-lg border border-steel bg-midnight p-7 transition-all duration-300 hover:border-sand/40 hover:bg-graphite"
            >
              <div className="flex items-center justify-between text-caption uppercase">
                <span className="text-sand">{article.category}</span>
                <span className="flex items-center gap-1.5 text-mist">
                  <Clock className="h-3 w-3" /> {article.readingTime} min
                </span>
              </div>
              <h3 className="mt-5 font-display text-h4 text-bone group-hover:text-sand">{article.title}</h3>
              <p className="mt-4 line-clamp-4 flex-1 text-body-sm text-mist">{article.abstract}</p>
              <div className="mt-6 border-t border-steel pt-5 text-body-sm text-mist">
                <span className="text-bone">{article.author}</span>
                {article.authorTitle && <span className="ml-2">&middot; {article.authorTitle}</span>}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
