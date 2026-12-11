import { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { ContactSection } from '@/components/editorial/sections'

interface ContactPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params

  return pageMeta(locale, '/contacto', {
    title: locale === 'es' ? 'Contacto' : 'Contact',
    description:
      locale === 'es'
        ? 'Hablemos de tu proyecto. Agenda una Discovery Call o envíanos un mensaje.'
        : "Let's talk about your project. Schedule a Discovery Call or send us a message."
  })
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  const c = HOME[(locale as Lang) in HOME ? (locale as Lang) : 'es']

  return <ContactSection c={c.contact} />
}
