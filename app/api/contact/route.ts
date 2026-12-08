import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'
import { SITE_EMAIL } from '@/lib/site-data'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service is not configured' },
        { status: 500 },
      )
    }

    const resend = new Resend(apiKey)
    const body = await request.json()
    const { firstName, lastName, email, phone, service, message } = body

    if (!firstName || !lastName || !email || !service) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      )
    }

    const safeFirst = escapeHtml(String(firstName))
    const safeLast = escapeHtml(String(lastName))
    const safeEmail = escapeHtml(String(email))
    const safePhone = phone ? escapeHtml(String(phone)) : ''
    const safeService = escapeHtml(String(service))
    const safeMessage = message
      ? escapeHtml(String(message)).replace(/\n/g, '<br>')
      : ''

    const result = await resend.emails.send({
      from: SITE_EMAIL,
      to: SITE_EMAIL,
      replyTo: String(email),
      subject: `New Property Inquiry from ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${safeFirst} ${safeLast}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ''}
          <p><strong>Inquiry Type:</strong> ${safeService}</p>
          ${safeMessage ? `<p><strong>Message:</strong></p><p>${safeMessage}</p>` : ''}
        </div>
      `,
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 },
      )
    }

    return NextResponse.json(
      { success: true, id: result.data?.id },
      { status: 200 },
    )
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}
