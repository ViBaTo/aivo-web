import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { AboutHero } from '@/components/sections/about/AboutHero'
import { AboutStory } from '@/components/sections/about/AboutStory'
import { AboutValues } from '@/components/sections/about/AboutValues'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    title: locale === 'es' ? 'Nosotros | AIVO' : 'About Us | AIVO',
    description:
      locale === 'es'
        ? 'Conoce al equipo detrás de AIVO. Obsesionados con hacer IA que funciona.'
        : 'Meet the team behind AIVO. Obsessed with making AI that works.'
  }
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <FinalCTA />
    </>
  )
}
