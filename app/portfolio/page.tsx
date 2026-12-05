import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { PortfolioShowcase } from '@/components/portfolio-showcase'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Explore representative residential, multi-home investor, and commercial real estate holdings overseen by YAB Group across the DMV Area.',
}

const PORTFOLIO_METRICS = [
  { value: 'DC · MD · VA', label: 'DMV Markets Served' },
  { value: 'Residential', label: 'Townhomes & Single-Family' },
  { value: 'Commercial', label: 'Office & Investor Holdings' },
  { value: '360°', label: 'Management & Advisory' },
] as const

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Portfolio"
        title="Properties Built to Perform"
        subtitle="Representative residential townhomes, single-family homes, and commercial investment assets overseen with hands-on stewardship across the DMV Area."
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
        title="Interested in Our Portfolio?"
        subtitle="Connect with our team to discuss management solutions, acquisition opportunities, or selling a DMV property."
        buttonLabel="Start a Conversation"
      />
    </main>
  )
}
