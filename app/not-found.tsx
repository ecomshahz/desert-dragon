import Link from 'next/link'
import { Container } from '@/components/ui/Container'

export default function NotFound() {
  return (
    <div className="grain relative flex min-h-[80vh] items-center pt-20">
      <Container className="text-center">
        <p className="eyebrow">404 · Not found</p>
        <h1 className="mt-6 font-display text-h1 text-bone gradient-text">
          That page is not in the portfolio.
        </h1>
        <p className="mx-auto mt-6 max-w-prose text-body-lg text-mist">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or has moved. Try the homepage, or browse the platform.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-md bg-sand px-6 text-body font-medium text-white transition-colors hover:bg-amber"
          >
            Back to Home
          </Link>
          <Link
            href="/insights"
            className="inline-flex h-12 items-center justify-center rounded-md border border-steel px-6 text-body text-bone transition-colors hover:border-sand hover:text-sand"
          >
            Browse Insights
          </Link>
        </div>
      </Container>
    </div>
  )
}
