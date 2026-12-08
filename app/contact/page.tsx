import type { Metadata } from 'next'
import { Clock, Globe, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/contact'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getContactPageJsonLd,
} from '@/lib/seo'
import { DMV_MARKETS, SITE_EMAIL } from '@/lib/site-data'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description:
    'Contact YAB Group to request a LIHTC or HUD property management proposal, first-time homebuyer consultation, or real estate advisory session in the DMV Area.',
  path: '/contact',
  ogImage: '/images/contact-property.png',
  ogImageAlt: 'Modern twilight architectural residence represented by YAB Group',
})

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={getContactPageJsonLd()} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s Start a Conversation"
        subtitle="Whether you are requesting an affordable housing or multifamily management proposal, preparing to purchase your first home, or planning a sale or investment, our team is ready to assist."
        image="/images/contact-property.png"
        imageAlt="Modern twilight architectural residence"
      />

      <section className="bg-background py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2">
          {/* Left Column: Inquiry Form */}
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              Send Us a Message
            </p>
            <h2 className="mt-4 font-heading text-2xl font-bold leading-snug text-foreground md:text-3xl">
              Fill out the form below and a member of our team will be in touch
              within one business day.
            </h2>
            <div className="my-8 h-px w-10 bg-primary" aria-hidden="true" />

            <ContactForm />
          </div>

          {/* Right Column: Office Card + Markets We Serve */}
          <div className="flex flex-col gap-12">
            <div className="border border-border bg-card p-8 md:p-10">
              <p className="text-xs font-medium uppercase tracking-widest text-primary">
                Our Office
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-foreground">
                YAB Group
              </h2>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                Real Estate &amp; Property Management
              </p>
              <div className="my-6 h-px w-8 bg-primary" aria-hidden="true" />

              <ul className="space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">DMV Area</p>
                    <p className="text-muted-foreground">
                      Washington, D.C. &middot; Maryland &middot; Northern
                      Virginia
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <a
                      href={`mailto:${SITE_EMAIL}`}
                      className="font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {SITE_EMAIL}
                    </a>
                    <p className="text-muted-foreground">
                      Consultations &amp; management proposals
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Globe
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      Who We Serve
                    </p>
                    <p className="text-muted-foreground">
                      Affordable Housing Owners (LIHTC &amp; HUD), First-Time
                      Homebuyers, Sellers &amp; Global Investors
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Clock
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      Monday &ndash; Friday
                    </p>
                    <p className="text-muted-foreground">
                      9:00 AM &ndash; 6:00 PM EST
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Markets We Serve
              </h2>
              <div className="my-5 h-px w-8 bg-primary" aria-hidden="true" />
              <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                {DMV_MARKETS.map((market) => (
                  <div
                    key={market.city}
                    className="border-b border-border/70 pb-3"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {market.city}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {market.region}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
