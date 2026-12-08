import Link from 'next/link'
import { BrandLogo } from '@/components/brand-logo'
import { NAV_LINKS, SITE_EMAIL } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-xs flex-col gap-4">
            <Link href="/" aria-label="YAB Group Home" className="w-fit">
              <BrandLogo compact />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Real estate brokerage for first-time buyers, sellers, and
              investors, paired with specialized LIHTC, HUD, multifamily, and
              single-family property management across the DMV Area.
            </p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="text-sm text-primary transition-colors hover:text-primary/80"
            >
              {SITE_EMAIL}
            </a>
          </div>

          <nav
            className="flex flex-col gap-4"
            aria-label="Footer navigation"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">
            {`© ${new Date().getFullYear()} YAB Group Real Estate & Property Management. All rights reserved.`}
          </p>
          <div className="h-px w-16 bg-primary/60" aria-hidden="true" />
        </div>
      </div>
    </footer>
  )
}
