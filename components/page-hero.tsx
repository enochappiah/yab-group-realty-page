interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative flex h-[60vh] min-h-[480px] items-end overflow-hidden bg-background">
      <img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:px-10">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        <div className="mb-6 h-px w-10 bg-primary" aria-hidden="true" />
        <h1 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
