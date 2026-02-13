import { setRequestLocale } from 'next-intl/server'
import {
  Hero,
  ProblemSection,
  SolutionSection,
  IndustriesSelector,
  CasesPreview,
  ProcessPreview,
  FinalCTA,
  CrossSellBanner
} from '@/components/sections/home'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <IndustriesSelector />
      <CasesPreview />
      <ProcessPreview />
      <FinalCTA />
      <CrossSellBanner />
    </>
  )
}
