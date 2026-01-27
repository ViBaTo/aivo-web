import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { locales, type Locale } from '@/i18n/config'
import { SITE_CONFIG } from '@/lib/constants'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { OrganizationJsonLd, LocalBusinessJsonLd } from '@/components/seo'
import '../globals.css'

// Font configurations
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap'
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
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
      ? 'AIVO by VIBATO | Inteligencia Artificial a Medida'
      : 'AIVO by VIBATO | Custom Artificial Intelligence'

  const description =
    locale === 'es'
      ? 'Proyectos bespoke de IA para empresas que quieren liderar su sector. Automatización inteligente, asistentes de IA y análisis predictivo.'
      : 'Bespoke AI projects for companies that want to lead their industry. Intelligent automation, AI assistants and predictive analytics.'

  return {
    title: {
      default: title,
      template: `%s | ${SITE_CONFIG.name}`
    },
    description,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: '/es',
        en: '/en'
      }
    },
    openGraph: {
      title,
      description,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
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
    <html lang={locale} className='scroll-smooth'>
      <head>
        <OrganizationJsonLd locale={locale} />
        <LocalBusinessJsonLd locale={locale} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <div className='flex min-h-screen flex-col'>
            <Header />
            <main className='flex-1'>{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
