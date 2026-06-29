import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'YAB Group | Real Estate & Property Management in the DMV Area',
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
    <html lang="en" className={`${inter.variable} ${cormorant.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
