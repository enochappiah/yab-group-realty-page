import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import {
  createPageMetadata,
  getAboutPageJsonLd,
  getBreadcrumbJsonLd,
} from '@/lib/seo'
import { ABOUT_VALUES, CLIENT_PROFILES } from '@/lib/site-data'

export const metadata: Metadata = createPageMetadata({
  title: 'About',
  description:
    'Learn about YAB Group — our DMV real estate brokerage for first-time homebuyers, sellers, and investors, and our specialized LIHTC, HUD, multifamily, and single-family property management expertise.',
  path: '/about',
  ogImage: '/images/about-office.png',
  ogImageAlt: 'YAB Group executive office interior overlooking the city skyline',
})

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={getAboutPageJsonLd()} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <PageHero
        eyebrow="About YAB Group"
        title="Built on Conviction. Driven by Results."
        subtitle="Combining deep local insight across Washington, D.C., Maryland, and Virginia with specialized affordable housing, LIHTC, and HUD property stewardship — and dedicated representation for homebuyers, sellers, and investors."
        image="/images/about-office.png"
        imageAlt="YAB Group executive office interior overlooking the city skyline"
      />

      {/* Section 2: Our Story */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                Our Story
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                People-Centered Stewardship. Institutional Discipline.
              </h2>
              <div className="mt-6 h-px w-10 bg-primary" aria-hidden="true" />
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
                <p>
                  YAB Group pairs deep hyper-local knowledge of the DMV Area
                  with a hands-on, detail-driven standard across both real
                  estate brokerage and property management. On the real estate
                  side, our advisory extends well beyond investment acquisitions
                  — we proudly guide first-time homebuyers, families, and
                  residential sellers through every step of buying and selling
                  with clarity and confidence.
                </p>
                <p>
                  At the forefront of our property management division is
                  specialized expertise in affordable housing, Low-Income
                  Housing Tax Credit (LIHTC), and HUD-assisted properties across
                  both multifamily communities and single-family residences. Our
                  team brings disciplined regulatory compliance, NSPIRE
                  inspection readiness, and responsive resident care to every
                  community we serve.
                </p>
                <p>
                  We treat every home and portfolio as if it were our own —
                  delivering transparent financial reporting, proactive physical
                  preservation, and steady partnership for housing developers,
                  first-time buyers, local homeowners, out-of-state owners, and
                  international investors.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Mission & Values */}
      <section className="border-y border-border bg-card py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Mission &amp; Values
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
              What We Stand For
            </h2>
            <blockquote className="my-10 max-w-3xl border-l border-primary pl-6 font-heading text-xl font-medium leading-relaxed text-foreground md:text-2xl">
              Commitment to exceptional customer service and asset protection —
              delivering elevated real estate and property management grounded
              in transparency and accountability.
            </blockquote>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {ABOUT_VALUES.map((value) => (
                <article key={value.number} className="bg-background p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {value.number}
                  </span>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
                    {value.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Who We Serve (3-Column Architectural Portrait Grid) */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Who We Serve
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
              Tailored Guidance for Every Client &amp; Portfolio
            </h2>
            <div className="mt-6 h-px w-10 bg-primary" aria-hidden="true" />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
              {CLIENT_PROFILES.map((profile) => (
                <article key={profile.title} className="group flex flex-col bg-card">
                  <div className="aspect-[3/4] overflow-hidden bg-background">
                    <img
                      src={profile.image}
                      alt={profile.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <div
                      className="mb-5 h-px w-6 bg-primary"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-2xl font-bold text-foreground">
                      {profile.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-widest text-primary">
                      {profile.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {profile.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Partner With a Team That Thinks Long-Term"
        subtitle="Discover how YAB Group supports LIHTC and HUD housing owners, first-time homebuyers, residential sellers, and real estate investors across the DMV Area."
        buttonLabel="Get In Touch"
      />
    </main>
  )
}
