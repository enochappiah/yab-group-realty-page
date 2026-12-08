import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PortfolioShowcase } from '@/components/portfolio-showcase'
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getPortfolioPageJsonLd,
} from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Portfolio',
  description:
    'Explore representative LIHTC and HUD affordable housing, multifamily, single-family homebuyer, and commercial real estate assets served by YAB Group across the DMV Area.',
  path: '/portfolio',
  ogImage: '/images/portfolio-hero.jpg',
  ogImageAlt:
    'Aerial top-down view of a modern urban skyline and commercial district',
})

const PORTFOLIO_METRICS = [
  { value: 'DC · MD · VA', label: 'DMV Markets Served' },
  { value: 'LIHTC · HUD', label: 'Affordable & Voucher Housing' },
  { value: 'Multi & SFH', label: 'Multifamily & Single-Family' },
  { value: '360°', label: 'Management & Brokerage' },
] as const

export default function PortfolioPage() {
  return (
    <main>
      <JsonLd data={getPortfolioPageJsonLd()} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />
      <PageHero
        eyebrow="Portfolio"
        title="Properties Built to Perform"
        subtitle="Representative multifamily communities, LIHTC and HUD-compliant housing, single-family homes for first-time buyers, and commercial investment assets served across the DMV Area."
        image="/images/portfolio-hero.jpg"
        imageAlt="Aerial top-down view of a modern urban skyline and commercial district"
      />

      {/* 4-Column KPI / Focus Strip */}
      <section className="border-y border-border bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border px-6 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-10">
          {PORTFOLIO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-10 first:pl-0 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <dt className="font-heading text-2xl font-bold text-primary md:text-3xl lg:text-4xl">
                {metric.value}
              </dt>
              <dd className="mt-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <PortfolioShowcase />

      <CtaBand
        title="Interested in Working Together?"
        subtitle="Connect with our team to discuss LIHTC and HUD property management, first-time homebuying guidance, acquisitions, or selling a DMV property."
        buttonLabel="Start a Conversation"
      />
    </main>
  )
}
