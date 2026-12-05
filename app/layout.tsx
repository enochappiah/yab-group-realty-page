import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'YAB Group | Real Estate & Property Management in the DMV Area',
    template: '%s — YAB Group',
  },
  description:
    'YAB Group offers elevated real estate and property management services in the DMV Area — tailored guidance, full-service management, and investment support for owners and investors.',
  icons: {
    icon: [
      {
        url: '/5A3E8153-AE1F-4C62-92AC-EA0B8F8AC67B.PNG',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/5A3E8153-AE1F-4C62-92AC-EA0B8F8AC67B.PNG',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/5A3E8153-AE1F-4C62-92AC-EA0B8F8AC67B.PNG',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} dark bg-background`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
