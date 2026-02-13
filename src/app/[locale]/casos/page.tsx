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
    title: locale === 'es' ? 'Lo que construimos | AIVO' : 'What we build | AIVO',
    description:
      locale === 'es'
        ? 'Cada proyecto es único. Descubre el tipo de soluciones de IA que diseñamos para empresas.'
        : 'Every project is unique. Discover the kind of AI solutions we design for businesses.'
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
