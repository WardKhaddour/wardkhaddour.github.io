import { about } from '@/data/about'
import { Metadata } from 'next'

export async function GET_APP_META_DATA(): Promise<Metadata> {
  const meta = about.meta
  const twitter = about.twitter
  const og = about.openGraph

  return {
    title: meta.title,
    description: meta.description,
    authors: [
      { name: 'Ward Khaddour', url: 'https://ward-khaddour.vercel.app' },
    ],
    keywords: meta.keywords.map(k => k),
    alternates: {
      canonical: 'https://ward-khaddour.vercel.app/',
      languages: {
        ar: 'https://ward-khaddour.vercel.app/ar',
        en: 'https://ward-khaddour.vercel.app/',
        de: 'https://ward-khaddour.vercel.app/de',
      },
    },
    other:{"google-site-verification":"tDynlxVOSEJsryngD6VOtjbyUHdo2F5L-Rj5arvfRsY"},
    icons: {
      icon: [
        {
          url: '/favicons/favicon-96x96.png',
          sizes: '96x96',
          type: 'image/png',
        },
        { url: '/favicons/favicon.ico', sizes: 'any', type: 'image/x-icon' },
        { url: '/favicons/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/favicons/apple-touch-icon.png', type: 'image/png' }],
      other: [
        {
          rel: 'icon',
          url: '/favicons/web-app-manifest-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          rel: 'icon',
          url: '/favicons/web-app-manifest-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
    },
    manifest: '/favicons/site.webmanifest',
    openGraph: {
      title: og.title,
      description: og.description,
      url: 'https://ward-khaddour.vercel.app',
      siteName: og.siteName,
      images: [
        {
          url: 'https://ward-khaddour.vercel.app/og-image.png',
          width: 1200,
          height: 630,
          alt: og.imageAlt,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: twitter.title,
      description: twitter.description,
      images: ['https://ward-khaddour.vercel.app/og-image.png'],
      creator: twitter.creator,
    },
  }
}
