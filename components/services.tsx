const propertyManagement = [
  "24/7 Maintenance Team Available",
  "Residential Property Management",
  "Commercial Property Management",
  "Rent Collection & Financial Reporting",
  "Property Inspections",
  "Emergency Maintenance Response",
]

const realEstate = [
  "Tenant Placement & Leasing Services",
  "First-time Homebuyer Support",
  "Investor-Focused Solutions",
]

function CheckRow({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-3 border-b border-border/70 py-3.5">
      <svg
        className="mt-0.5 h-5 w-5 shrink-0 text-foreground"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M4 10.5l3.5 3.5L16 5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-base leading-snug text-foreground/90">{label}</span>
    </li>
  )
}

export function Services() {
  return (
    <section id="services" className="border-t border-border/70 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            What We Offer
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
            Comprehensive services, tailored to your assets.
          </h2>
        </div>

        {/* Area 1: Property Management */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Area 01
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-foreground">
              Property Management
            </h3>
            <ul className="mt-6">
              {propertyManagement.map((item) => (
                <CheckRow key={item} label={item} />
              ))}
            </ul>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
            <img
              src="/images/services-management.png"
              alt="Elegant modern living room interior with neutral palette"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Area 2: Real Estate Services */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-last aspect-[5/4] overflow-hidden rounded-2xl lg:order-first">
            <img
              src="/images/real-estate.png"
              alt="Bright modern kitchen and dining space in a luxury home"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Area 02
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-foreground">
              Real Estate Services
            </h3>
            <ul className="mt-6">
              {realEstate.map((item) => (
                <CheckRow key={item} label={item} />
              ))}
            </ul>
          </div>
        </div>

        {/* Area 3: Commitment */}
        <div className="mt-20 rounded-2xl bg-primary px-8 py-16 text-center sm:px-16 lg:py-20">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
            Area 03 — Our Commitment
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-balance font-serif text-3xl font-medium leading-snug text-primary-foreground sm:text-4xl">
            Commitment to Exceptional Customer Service and Asset Protection.
          </p>
        </div>
      </div>
    </section>
  )
}
