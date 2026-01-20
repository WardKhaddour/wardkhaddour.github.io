import { Providers } from '@/components/providers'
import { ScrollToTop } from '@/components/scroll-to-top'
import { GET_APP_LD } from '@/meta/app-ld'
import { GET_APP_META_DATA } from '@/meta/app-meta'
import '@/styles/globals.css'
import { Header } from '@/views'
import Footer from '@/views/footer'
import { Open_Sans } from 'next/font/google'
import Script from 'next/script'

const openSans = Open_Sans({ subsets: ['latin'] })

export const generateMetadata = GET_APP_META_DATA

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const APP_LD = await GET_APP_LD()

  return (
    <html lang='en' suppressHydrationWarning className='no-js dark'>
      <head>
        <Script
          id='ld-json'
          type='application/ld+json'
          strategy='beforeInteractive'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(APP_LD),
          }}
        />
        <noscript>
          <style>{`
            .no-js .js-dependent  {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js');`,
          }}
        />
      </head>
      <body className={openSans.className}>
        <Providers>
          <div className='bg-background dark:bg-dark-background text-text dark:text-dark-text flex min-h-screen flex-col scroll-smooth transition-colors duration-300'>
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
        <ScrollToTop />
      </body>
    </html>
  )
}
