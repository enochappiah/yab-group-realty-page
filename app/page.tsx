import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { Hero } from '@/components/hero'
import { Reveal } from '@/components/reveal'
import { createPageMetadata, SITE_DESCRIPTION } from '@/lib/seo'
import { FEATURED_PROPERTIES, WHY_PILLARS } from '@/lib/site-data'

export const metadata: Metadata = createPageMetadata({
  title: 'YAB Group | Real Estate & Property Management in the DMV Area',
  description: SITE_DESCRIPTION,
  path: '/',
})

const DISCIPLINES = [
  {
    watermark: 'Management',
    eyebrow: 'LIHTC · HUD · Multifamily & Single-Family',
    title: 'Affordable Housing & Property Management',
    description:
      'Compliance-driven third-party management anchored in Low-Income Housing Tax Credit (LIHTC) and HUD-assisted multifamily communities and single-family properties — uniting regulatory precision, NSPIRE readiness, and people-centered resident stewardship.',
    ctaLabel: 'Explore Management Services',
    href: '/services#property-management',
  },
  {
    watermark: 'Brokerage',
    eyebrow: 'First-Time Buyers · Sellers · Investors',
    title: 'Homebuying, Sales & Acquisitions',
    description:
      'Dedicated real estate representation for first-time homebuyers purchasing their first residence as well as sellers and investors executing residential, multifamily, and commercial transactions across Washington, D.C., Maryland, and Virginia.',
    ctaLabel: 'Explore Brokerage Services',
    href: '/services#real-estate-brokerage',
  },
] as const

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Section 2: What We Do / Two Disciplines */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                What We Do
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                Two Disciplines. One Standard of Excellence.
              </h2>
              <div className="mt-6 h-px w-10 bg-primary" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {DISCIPLINES.map((discipline) => (
                <article
                  key={discipline.title}
                  className="group relative overflow-hidden bg-card p-10 transition-colors duration-300 hover:bg-[#1e1e1e] md:p-14"
                >
                  <p
                    className="pointer-events-none select-none font-heading text-7xl font-bold leading-none text-primary/10 md:text-8xl lg:text-[6.75rem]"
                    aria-hidden="true"
                  >
                    {discipline.watermark}
                  </p>
                  <h3 className="relative z-10 -mt-3 font-heading text-2xl font-bold text-foreground md:text-3xl">
                    {discipline.title}
                  </h3>
                  <p className="mt-3 text-xs font-medium uppercase tracking-widest text-primary">
                    {discipline.eyebrow}
                  </p>
                  <div
                    className="my-6 h-px w-8 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    {discipline.description}
                  </p>
                  <Link
                    href={discipline.href}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
                  >
                    {discipline.ctaLabel}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Featured Properties */}
      <section className="border-y border-border bg-card py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Featured Properties
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  A Portfolio Built to Last
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
              >
                View All Properties
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
              {FEATURED_PROPERTIES.map((property) => (
                <Link
                  key={property.id}
                  href="/portfolio"
                  className="group relative block aspect-[3/4] overflow-hidden bg-background"
                >
                  <img
                    src={property.image}
                    alt={property.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <p className="text-xs font-medium uppercase tracking-widest text-primary">
                      {property.category}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                      {property.location}
                    </h3>
                    <p className="max-h-0 overflow-hidden text-sm leading-relaxed text-white/75 opacity-0 transition-all duration-500 group-hover:mt-3 group-hover:max-h-32 group-hover:opacity-100">
                      {property.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Why YAB Group */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                Why YAB Group
              </p>
              <div
                className="mt-6 select-none font-heading text-8xl leading-none text-primary/20"
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <blockquote className="-mt-6 font-heading text-3xl font-bold leading-snug text-foreground md:text-4xl">
                Commitment to exceptional customer service and asset protection
                — treating every property as if it were our own.
              </blockquote>
              <div className="mt-8 h-px w-12 bg-primary" aria-hidden="true" />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Whether you own LIHTC or HUD-assisted housing, are purchasing
                your first home, or are managing an investment portfolio locally
                or from abroad, our team delivers disciplined compliance,
                personal guidance, and lasting asset protection.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="divide-y divide-border border-y border-border">
                {WHY_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="flex gap-6 py-7">
                    <span className="w-10 shrink-0 font-heading text-2xl font-bold text-primary/35">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 5: Bottom CTA Band */}
      <CtaBand
        title="Ready to Build Something That Lasts?"
        subtitle="Partner with YAB Group for affordable housing, LIHTC, and HUD property management, first-time homebuyer guidance, and strategic real estate representation across the DMV Area."
        buttonLabel="Start a Conversation"
      />
    </main>
  )
}
