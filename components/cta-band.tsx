import Link from 'next/link'

interface CtaBandProps {
  title: string
  subtitle: string
  buttonLabel: string
  href?: string
}

export function CtaBand({
  title,
  subtitle,
  buttonLabel,
  href = '/contact',
}: CtaBandProps) {
  return (
    <section className="border-t border-border bg-card py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="max-w-xl">
          <div className="mb-6 h-px w-10 bg-primary" aria-hidden="true" />
          <h2 className="font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <Link
          href={href}
          className="inline-flex shrink-0 items-center justify-center bg-primary px-8 py-4 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-primary/90"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  )
}
