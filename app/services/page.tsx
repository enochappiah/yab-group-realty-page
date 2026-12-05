import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import {
  ACQUISITION_SERVICES,
  CORE_SERVICES,
  PROCESS_STEPS,
  SELLING_SERVICES,
} from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Comprehensive real estate, investor property acquisition, property selling, and full-service property management solutions across the DMV Area.',
}

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive Services, Tailored to Your Assets."
        subtitle="Full-lifecycle property management, strategic acquisitions, and seller representation engineered for residential and commercial owners in the DMV Area."
        image="/images/dillon-kydd-2keCPb73aQY-unsplash.jpg"
        imageAlt="Modern residential brick and siding homes along a sunlit DMV street"
      />

      {/* Section 2: Core Property Management & Advisory */}
      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Core Capabilities
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Property Management &amp; Advisory
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Every service is structured to protect your physical asset,
                  elevate tenant quality, and deliver consistent long-term
                  returns with complete operational clarity.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-card">
                  <img
                    src="/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG"
                    alt="Modern three-story brick rowhouses managed in the DMV Area"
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

      {/* Section 3: Acquisitions & Property Selling (Alternating #1A1A1A Surface) */}
      <section className="border-y border-border bg-card py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Subsection A: Investor Property Purchase */}
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-widest text-primary">
                  Acquisitions
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                  Investor Property Purchase
                </h2>
                <div
                  className="my-6 h-px w-10 bg-primary"
                  aria-hidden="true"
                />
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                  Disciplined acquisition advisory built for investors seeking
                  strong cash flow, off-market access, and rigorous due
                  diligence across Washington, D.C., Maryland, and Virginia.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
                  <img
                    src="/images/IMG_4539.JPG"
                    alt="Row of Mid-Atlantic colonial townhomes at twilight"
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

          {/* Subsection B: Property Selling */}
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
                  negotiation designed to position your property for qualified
                  buyers and optimal closing terms.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
                  <img
                    src="/images/IMG_4538.JPG"
                    alt="Contemporary residential townhomes prepared for sale"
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
        title="Let’s Talk About Your Portfolio"
        subtitle="Request a tailored consultation or management proposal built around your DMV real estate goals."
        buttonLabel="Start a Conversation"
      />
    </main>
  )
}
