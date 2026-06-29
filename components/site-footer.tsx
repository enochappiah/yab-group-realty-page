const footerLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Accessibility", href: "#" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">
              YAB Group
            </span>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Real Estate &amp; Property Management
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Elevated real estate and property management services for owners
              and investors across the DMV Area.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </p>
            <a
              href="mailto:info@yabgrouprealestate.com"
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              info@yabgrouprealestate.com
            </a>
            {/* <span className="text-sm text-foreground/80">DMV Area</span> */}
          </div>

          {/* <nav className="flex flex-col gap-3" aria-label="Footer">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Legal
            </p>
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav> */}
        </div>

        <div className="mt-12 border-t border-border/70 pt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} YAB Group Real Estate &amp; Property
            Management. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
