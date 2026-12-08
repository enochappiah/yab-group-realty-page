'use client'

import { useState, type FormEvent } from 'react'
import { SERVICE_OPTIONS } from '@/lib/site-data'

const inputClass =
  'w-full rounded-none border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary disabled:cursor-not-allowed disabled:opacity-50'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      if (formData.get('_gotcha')) {
        setSubmitted(true)
        return
      }

      const data = {
        firstName: String(formData.get('firstName') ?? '').trim(),
        lastName: String(formData.get('lastName') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim(),
        service: String(formData.get('service') ?? '').trim(),
        message: String(formData.get('message') ?? '').trim(),
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => null)
        throw new Error(body?.error || 'Failed to send inquiry')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="border border-border bg-card p-10">
        <div className="mb-6 h-px w-10 bg-primary" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold text-foreground">
          Thank You for Reaching Out.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          We&apos;ve received your inquiry and a member of the YAB Group team
          will be in touch within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 border border-primary px-6 py-3 text-xs font-medium uppercase tracking-widest text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {error && (
        <div
          role="alert"
          className="border border-destructive/60 bg-destructive/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="firstName" label="First Name" required>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            placeholder="First name"
            className={inputClass}
            disabled={loading}
          />
        </Field>
        <Field id="lastName" label="Last Name" required>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            placeholder="Last name"
            className={inputClass}
            disabled={loading}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="email" label="Email Address" required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={inputClass}
            disabled={loading}
          />
        </Field>
        <Field id="phone" label="Phone Number">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(optional)"
            className={inputClass}
            disabled={loading}
          />
        </Field>
      </div>

      <Field id="service" label="Inquiry Type" required>
        <select
          id="service"
          name="service"
          required
          defaultValue={SERVICE_OPTIONS[0].value}
          className={inputClass}
          disabled={loading}
        >
          {SERVICE_OPTIONS.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-card text-foreground"
            >
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Message" required>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your LIHTC/HUD property, homebuying timeline, listing, or investment goals..."
          className={inputClass}
          disabled={loading}
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className="self-start bg-primary px-10 py-4 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  required = false,
  children,
}: {
  id: string
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
      >
        {label}
        {required && <span className="ml-1 text-primary">*</span>}
      </label>
      {children}
    </div>
  )
}
