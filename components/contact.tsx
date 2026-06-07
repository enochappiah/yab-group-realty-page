"use client"

import { useState, type FormEvent } from "react"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <img
        src="/images/contact-property.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/85" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <div className="text-primary-foreground">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground/60">
            Get in Touch
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Let&apos;s Discuss Your Property Goals.
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-primary-foreground/75">
            Share a few details and our team will reach out to schedule your
            consultation or prepare a tailored property management proposal.
          </p>
          <div className="mt-10 space-y-2 text-primary-foreground/80">
            <p className="text-sm">info@yabgrouprealestate.com</p>
            <p className="text-sm">Tampa, Florida</p>
          </div>
        </div>

        <div className="rounded-2xl bg-background p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <h3 className="font-serif text-2xl font-medium text-foreground">
                Thank you for reaching out.
              </h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                We&apos;ve received your inquiry and a member of the YAB Group
                team will be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="firstName" label="First Name">
                  <input id="firstName" name="firstName" type="text" required className={inputClass} />
                </Field>
                <Field id="lastName" label="Last Name">
                  <input id="lastName" name="lastName" type="text" required className={inputClass} />
                </Field>
              </div>
              <Field id="email" label="Email">
                <input id="email" name="email" type="email" required className={inputClass} />
              </Field>
              <Field id="phone" label="Phone">
                <input id="phone" name="phone" type="tel" className={inputClass} />
              </Field>
              <Field id="service" label="What services are you interested in?">
                <select id="service" name="service" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="property-management">Property Management</option>
                  <option value="real-estate">Real Estate Services</option>
                </select>
              </Field>
              <Field id="message" label="Message">
                <textarea id="message" name="message" rows={4} className={inputClass} />
              </Field>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/40 focus:ring-2 focus:ring-ring/30"

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}
