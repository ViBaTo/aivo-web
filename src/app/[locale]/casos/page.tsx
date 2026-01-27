import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { CasesHero } from '@/components/sections/cases/CasesHero'
import { CasesGrid } from '@/components/sections/cases/CasesGrid'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

interface CasesPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: CasesPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    title: locale === 'es' ? 'Casos de Éxito | AIVO' : 'Success Cases | AIVO',
    description:
      locale === 'es'
        ? 'Descubre cómo hemos ayudado a empresas a transformar su negocio con IA. Resultados reales, métricas reales.'
        : 'Discover how we have helped companies transform their business with AI. Real results, real metrics.'
  }
}

export default async function CasesPage({ params }: CasesPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <CasesHero />
      <CasesGrid />
      <FinalCTA />
    </>
  )
}
