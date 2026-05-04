'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'
import { articles, articleHref, type Article } from '@/lib/insights'
import { cn } from '@/lib/utils'

const filters: { value: 'all' | Article['category']; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'market', label: 'Market analysis' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'company', label: 'Company' },
]

export function InsightsClient() {
  const [filter, setFilter] = useState<'all' | Article['category']>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return articles
    return articles.filter((a) => a.category === filter)
  }, [filter])

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-sm border px-4 py-2 text-body-sm font-medium transition-colors',
              filter === f.value
                ? 'border-sand bg-sand/[0.08] text-sand'
                : 'border-steel text-mist hover:border-mist hover:text-bone'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.slug}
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
            <div className="mt-6 flex items-center justify-between border-t border-steel pt-5 text-body-sm text-mist">
              <div>
                <span className="text-bone">{article.author}</span>
                {article.authorTitle && <div className="mt-0.5 text-caption">{article.authorTitle}</div>}
              </div>
              <ArrowRight className="h-4 w-4 text-mist transition-transform group-hover:translate-x-1 group-hover:text-sand" />
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
