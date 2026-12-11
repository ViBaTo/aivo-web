import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { Inter_Tight, Instrument_Serif, Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { locales, type Locale } from '@/i18n/config'
import { SITE_CONFIG } from '@/lib/constants'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileCtaBar } from '@/components/layout/MobileCtaBar'
import { SiteJsonLd } from '@/components/seo'
import '../globals.css'

// Font configurations
const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['300', '400', '500', '600']
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic']
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap'
})

// Generate static params for all locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

// Generate metadata
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  const title =
    locale === 'es'
      ? 'IA y automatización a medida para fabricantes · Valencia | AIVO by VIBATO'
      : 'Made-to-measure AI and automation for manufacturers · Valencia | AIVO by VIBATO'

  const description =
    locale === 'es'
      ? 'Automatizamos con IA a medida el trabajo repetitivo de oficina técnica, comercial y planta en empresas que fabrican. Calcula tu ahorro y agenda una llamada de 30 minutos.'
      : 'We automate the repetitive work of engineering, sales and plant teams in manufacturing companies with made-to-measure AI. Calculate your savings and book a 30-minute call.'

  return {
    title: {
      default: title,
      template: `%s | ${SITE_CONFIG.brand}`
    },
    description,
    metadataBase: new URL(SITE_CONFIG.url),
    // Each page sets its own canonical and hreflang (see src/lib/seo.ts)
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.url}/${locale}`,
      siteName: SITE_CONFIG.brand,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    },
    robots: {
      index: true,
      follow: true
    }
  }
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  // Get messages for the current locale
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable} scroll-smooth`}
    >
      <head>
        <SiteJsonLd locale={locale} />
      </head>
      <body
        className='font-body antialiased bg-paper text-ink'
      >
        <NextIntlClientProvider messages={messages}>
          <div className='flex min-h-screen flex-col'>
            <Header />
            <main className='flex-1'>{children}</main>
            <Footer />
          </div>
          <MobileCtaBar />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
