import Link from 'next/link'
import { AnimatedCounter } from '@/components/reveal'
import { HOME_STATS } from '@/lib/site-data'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-background"
    >
      <img
        src="/images/IMG_4538.JPG"
        alt="Contemporary residential townhomes in the DMV Area at dusk"
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/75 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10">
        <div className="max-w-3xl">
          <p className="mb-6 text-xs font-medium uppercase tracking-widest text-primary">
            Property Management &amp; Home Buying and Acquisitions
          </p>
          <div className="mb-8 h-px w-12 bg-primary" aria-hidden="true" />
          <h1 className="font-heading text-5xl font-bold leading-none text-white md:text-7xl lg:text-8xl">
            Property Management. Real Estate. Lasting Value.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Providing comprehensive property management and asset management solutions 
            across the DMV area. We specialize in multifamily and single-family property 
            operations, affordable housing management, LIHTC compliance, and HUD-assisted 
            housing programs. We also support first-time homebuyers and real estate 
            investors through informed guidance and strategic property acquisition 
            opportunities. Our focus is on maximizing asset performance, maintaining 
            regulatory compliance, protecting property value, and delivering exceptional 
            real estate and management services for property owners, homebuyers, and 
            investors.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center bg-primary px-8 py-4 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              View Our Portfolio
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/40 px-8 py-4 text-xs font-medium uppercase tracking-widest text-white transition-all duration-300 hover:border-primary hover:text-primary"
            >
              Request a Consultation
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-white/15 pt-10 sm:grid-cols-3">
          {HOME_STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="font-heading text-4xl font-bold leading-none text-primary md:text-5xl">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  displayOverride={
                    'displayOverride' in stat ? stat.displayOverride : undefined
                  }
                />
              </dt>
              <dd className="mt-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
