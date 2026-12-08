import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION, SITE_LEGAL_NAME, SITE_NAME } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_LEGAL_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#121212',
    theme_color: '#121212',
    icons: [
      {
        src: '/5A3E8153-AE1F-4C62-92AC-EA0B8F8AC67B.PNG',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
