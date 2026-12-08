'use client'

import { useState } from 'react'
import { PORTFOLIO_PROPERTIES, type PropertyItem } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type FilterOption = 'all' | 'residential' | 'commercial'

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Properties' },
  { id: 'residential', label: 'Residential & Affordable Housing' },
  { id: 'commercial', label: 'Commercial & Investment' },
]

function PropertyCard({ property }: { property: PropertyItem }) {
  return (
    <article className="group flex flex-col bg-card">
      <div className="aspect-video overflow-hidden bg-background">
        <img
          src={property.image}
          alt={property.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="text-primary">{property.typeLabel}</span>
            <span className="text-border" aria-hidden="true">
              |
            </span>
            <span className="text-muted-foreground">{property.scaleLabel}</span>
          </div>
          <span
            className={
              property.status === 'STABILIZED'
                ? 'text-success'
                : 'text-warning'
            }
          >
            {property.status}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
          {property.title}
        </h3>
        <p className="mt-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          {property.location}
        </p>

        <div className="my-5 h-px w-6 bg-primary" aria-hidden="true" />

        <p className="text-sm leading-relaxed text-muted-foreground">
          {property.summary}
        </p>
      </div>
    </article>
  )
}

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<FilterOption>('all')

  const residentialItems = PORTFOLIO_PROPERTIES.filter(
    (item) => item.category === 'residential',
  )
  const commercialItems = PORTFOLIO_PROPERTIES.filter(
    (item) => item.category === 'commercial',
  )

  const showResidential = filter === 'all' || filter === 'residential'
  const showCommercial = filter === 'all' || filter === 'commercial'

  return (
    <div className="bg-background">
      {/* Interactive Filter Bar */}
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-4 md:px-10">
        <div
          className="flex flex-wrap gap-3"
          role="tablist"
          aria-label="Filter portfolio properties"
        >
          {FILTERS.map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  'border px-6 py-2.5 text-xs font-medium uppercase tracking-widest transition-all duration-300',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-transparent text-muted-foreground hover:border-primary hover:text-primary',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Residential Holdings */}
      {showResidential && (
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                Residential &amp; Affordable Housing
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                Multifamily, Townhomes &amp; Single-Family
              </h2>
              <div className="my-6 h-px w-10 bg-primary" aria-hidden="true" />
              <p className="text-base leading-relaxed text-muted-foreground">
                LIHTC and HUD-assisted multifamily communities, voucher-ready
                single-family homes, and residential properties ideal for
                first-time and move-up homebuyers across Washington, D.C.,
                Maryland, and Northern Virginia.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
              {residentialItems.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commercial & Investment Holdings */}
      {showCommercial && (
        <section
          className={cn(
            'py-16 md:py-24',
            showResidential && 'border-t border-border',
          )}
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                Commercial &amp; Investment
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                Portfolios, Office &amp; Acquisitions
              </h2>
              <div className="my-6 h-px w-10 bg-primary" aria-hidden="true" />
              <p className="text-base leading-relaxed text-muted-foreground">
                Multi-home investor portfolios, commercial office assets, and
                value-add residences guided with institutional underwriting and
                active oversight.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
              {commercialItems.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
