import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you requested could not be found on YAB Group.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center bg-background pt-20">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <p className="text-xs font-medium uppercase tracking-widest text-primary">
          404 &middot; Page Not Found
        </p>
        <div className="my-6 h-px w-10 bg-primary" aria-hidden="true" />
        <h1 className="max-w-xl font-heading text-4xl font-bold leading-tight text-foreground md:text-6xl">
          The page you requested could not be found.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
          Return to the YAB Group homepage or explore our services and portfolio
          across the DMV Area.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="bg-primary px-8 py-4 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-primary/90"
          >
            Return Home
          </Link>
          <Link
            href="/contact"
            className="border border-border px-8 py-4 text-xs font-medium uppercase tracking-widest text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  )
}
