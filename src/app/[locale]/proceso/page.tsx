import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { ProcessHero } from '@/components/sections/process/ProcessHero'
import { ProcessTimeline } from '@/components/sections/process/ProcessTimeline'
import { ProcessFAQ } from '@/components/sections/process/ProcessFAQ'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

interface ProcessPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: ProcessPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    title: locale === 'es' ? 'Nuestro Proceso | AIVO' : 'Our Process | AIVO',
    description:
      locale === 'es'
        ? 'Descubre cómo trabajamos: de la idea a la realidad sin complicaciones. Proceso transparente y colaborativo.'
        : 'Discover how we work: from idea to reality without complications. Transparent and collaborative process.'
  }
}

export default async function ProcessPage({ params }: ProcessPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <ProcessHero />
      <ProcessTimeline />
      <ProcessFAQ />
      <FinalCTA />
    </>
  )
}
