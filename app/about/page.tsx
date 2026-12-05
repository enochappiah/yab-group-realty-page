import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ABOUT_VALUES, CLIENT_PROFILES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about YAB Group — our DMV Area market expertise, core values, and hands-on approach to real estate and property management.',
}

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About YAB Group"
        title="Built on Conviction. Driven by Results."
        subtitle="Combining deep local insight across Washington, D.C., Maryland, and Virginia with disciplined, hands-on property stewardship."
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
                Maximizing Your Investment Potential, Wherever You Are.
              </h2>
              <div className="mt-6 h-px w-10 bg-primary" aria-hidden="true" />
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
                <p>
                  YAB Group brings deep local knowledge of the DMV Area market
                  together with a hands-on, detail-driven approach to property
                  management and real estate advisory. Whether you are a local
                  owner, managing assets from out of state, or investing
                  internationally, our team is dedicated to protecting your
                  property and growing its value.
                </p>
                <p>
                  We treat every property as if it were our own — pairing
                  transparent reporting with responsive service so owners can
                  make informed decisions and hold real estate with confidence.
                </p>
                <p>
                  From strategic acquisitions and market-backed pricing to
                  vetted tenant placement and full-lifecycle asset management,
                  every engagement is structured for durable performance across
                  shifting market cycles.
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
              Tailored Support Across Every Distance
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
        subtitle="Discover how YAB Group can protect your DMV property and strengthen your portfolio performance."
        buttonLabel="Get In Touch"
      />
    </main>
  )
}
