const stats = [
  { value: "Local", label: "Tampa Bay market expertise" },
  { value: "Out-of-State", label: "Remote owner support" },
  { value: "International", label: "Global investor guidance" },
]

export function About() {
  return (
    <section id="about" className="border-t border-border/70 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <img
            src="/images/about-office.png"
            alt="Sophisticated modern office interior with neutral tones"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Why YAB Group
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
            Maximizing your investment potential, wherever you are.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            YAB Group brings deep local knowledge of the Tampa Bay market
            together with a hands-on, detail-driven approach to property
            management. Whether you are a local owner, managing assets from out
            of state, or investing internationally, our team is dedicated to
            protecting your property and growing its value.
          </p>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            We treat every property as if it were our own — pairing transparent
            reporting with responsive service so you can invest with confidence.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="bg-background p-6">
                <dt className="font-serif text-2xl font-medium text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
