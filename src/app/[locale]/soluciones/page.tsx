import { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { SolutionsHero } from '@/components/sections/solutions/SolutionsHero'
import { SolutionCategories } from '@/components/sections/solutions/SolutionCategories'
import { TechStack } from '@/components/sections/solutions/TechStack'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

interface SolutionsPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: SolutionsPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata' })

  return {
    title: locale === 'es' ? 'Soluciones de IA | AIVO' : 'AI Solutions | AIVO',
    description:
      locale === 'es'
        ? 'Soluciones de inteligencia artificial a medida: automatización, asistentes IA, análisis predictivo e integraciones.'
        : 'Custom AI solutions: automation, AI assistants, predictive analytics and integrations.'
  }
}

export default async function SolutionsPage({ params }: SolutionsPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <SolutionsHero />
      <SolutionCategories />
      <TechStack />
      <FinalCTA />
    </>
  )
}
