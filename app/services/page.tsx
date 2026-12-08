import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServicesJsonLd,
} from '@/lib/seo'
import {
  ACQUISITION_SERVICES,
  AFFORDABLE_HOUSING_PILLARS,
  CORE_SERVICES,
  FIRST_TIME_BUYER_SERVICES,
  PROCESS_STEPS,
  SELLING_SERVICES,
} from '@/lib/site-data'

export const metadata: Metadata = createPageMetadata({
  title: 'Services',
  description:
    'Specialized affordable housing, LIHTC, and HUD property management for multifamily and single-family properties, plus real estate brokerage for first-time homebuyers, sellers, and investors in the DMV Area.',
  path: '/services',
  keywords: [
    'LIHTC compliance management',
    'HUD NSPIRE inspection readiness',
    'Project-Based Section 8 management',
    'Housing Choice Voucher property management',
    'first-time homebuyer guidance Washington DC Maryland Virginia',
    'investment property acquisition underwriting DMV',
  ],
})

const PROPERTY_MANAGEMENT_FOCUS = [
  'LIHTC Tax-Credit Communities',
  'HUD-Assisted & Section 8 Housing',
  'Multifamily Communities',
  'Single-Family & Scattered-Site',
] as const

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={getServicesJsonLd()} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <PageHero
        eyebrow="Our Services"
        title="Compliance-Driven Management. Full-Spectrum Brokerage."
        subtitle="Specialized affordable housing, LIHTC, and HUD property management for multifamily and single-family portfolios, paired with dedicated real estate representation for first-time homebuyers, sellers, and investors across the DMV Area."
        image="/images/dillon-kydd-2keCPb73aQY-unsplash.jpg"
        imageAlt="Modern residential brick and siding homes along a sunlit DMV street"
      />

      {/* Section 2: Property Management — Core Front: Affordable Housing, LIHTC & HUD */}
      <section
        id="property-management"
        className="scroll-mt-20 bg-background py-24 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Core Property Management Expertise
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Affordable Housing, LIHTC &amp; HUD Management
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  At the forefront of our property management practice is deep
                  operational and regulatory expertise across Low-Income Housing
                  Tax Credit (LIHTC) and HUD-assisted properties — spanning both
                  multifamily communities and scattered-site single-family
                  homes. We unite audit-ready compliance with resident-first
                  stewardship to protect long-term asset health.
                </p>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {PROPERTY_MANAGEMENT_FOCUS.map((item) => (
                    <li
                      key={item}
                      className="border border-border bg-card px-4 py-2 text-[11px] font-medium uppercase tracking-widest text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-card">
                  <img
                    src="/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG"
                    alt="Modern three-story brick multifamily residences managed in the DMV Area"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {AFFORDABLE_HOUSING_PILLARS.map((pillar) => (
                <article key={pillar.number} className="bg-card p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground md:text-2xl">
                    {pillar.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="my-20 h-px w-full bg-border" aria-hidden="true" />

          {/* Full-Service Management & Advisory Capabilities */}
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Integrated Capabilities
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Comprehensive Management &amp; Advisory
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Beyond regulated affordable housing, our team delivers
                  end-to-end operational management, leasing, valuation, and
                  brokerage advisory for multifamily, single-family, and
                  commercial owners throughout Washington, D.C., Maryland, and
                  Northern Virginia.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-card">
                  <img
                    src="/images/services-management.png"
                    alt="Well-appointed residential interior reflecting high property stewardship standards"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {CORE_SERVICES.map((service) => (
                <article key={service.number} className="bg-card p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {service.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground md:text-2xl">
                    {service.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Real Estate Brokerage (First-Time Homebuyers, Investor Acquisitions & Selling) */}
      <section
        id="real-estate-brokerage"
        className="scroll-mt-20 border-y border-border bg-card py-24 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Subsection A: First-Time & Residential Homebuyers */}
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Residential Buyer Representation
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  First-Time &amp; Residential Homebuyers
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Our real estate practice is built for everyday homebuyers as
                  much as seasoned investors. We guide first-time buyers and
                  growing households with clear education, local market insight,
                  and steadfast advocacy from pre-approval through closing day.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
                  <img
                    src="/images/real-estate.png"
                    alt="Bright modern residential kitchen and dining space welcoming first-time homebuyers"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {FIRST_TIME_BUYER_SERVICES.map((item) => (
                <article key={item.number} className="bg-background p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground md:text-2xl">
                    {item.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="my-20 h-px w-full bg-border" aria-hidden="true" />

          {/* Subsection B: Investor Property Acquisitions */}
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Investment Acquisitions
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Investor Property Purchase
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Disciplined acquisition advisory for individual and
                  institutional investors seeking single-family, multifamily,
                  and commercial assets backed by rigorous underwriting and
                  on-the-ground due diligence across DC, Maryland, and Virginia.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
                  <img
                    src="/images/IMG_4539.JPG"
                    alt="Row of Mid-Atlantic colonial townhomes at twilight"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {ACQUISITION_SERVICES.map((item) => (
                <article key={item.number} className="bg-background p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground md:text-2xl">
                    {item.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="my-20 h-px w-full bg-border" aria-hidden="true" />

          {/* Subsection C: Property Selling */}
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Disposition &amp; Sales
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Property Selling
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Strategic pricing, targeted marketing, and disciplined
                  negotiation designed to position residential homes and
                  investment assets in front of qualified homebuyers and active
                  investors for optimal closing terms.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
                  <img
                    src="/images/IMG_4538.JPG"
                    alt="Contemporary residential townhomes prepared for sale"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {SELLING_SERVICES.map((item) => (
                <article key={item.number} className="bg-background p-10">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground md:text-2xl">
                    {item.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: How We Work / 4-Step Process */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Our Process
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
              How We Work
            </h2>
            <div className="mt-6 h-px w-10 bg-primary" aria-hidden="true" />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <article key={step.number} className="bg-card p-8">
                  <span className="font-heading text-2xl font-bold text-primary/35">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <div
                    className="my-5 h-px w-6 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let’s Discuss Your Property or Homebuying Goals"
        subtitle="Request a compliance-ready LIHTC or HUD property management proposal, or schedule a personalized buyer, seller, or investor consultation in the DMV Area."
        buttonLabel="Start a Conversation"
      />
    </main>
  )
}
