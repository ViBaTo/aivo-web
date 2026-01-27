import { setRequestLocale } from 'next-intl/server'
import {
  Hero,
  TrustBar,
  ProblemSection,
  SolutionSection,
  IndustriesSelector,
  CasesPreview,
  ProcessPreview,
  FinalCTA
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
      <TrustBar />
      <ProblemSection />
      <SolutionSection />
      <IndustriesSelector />
      <CasesPreview />
      <ProcessPreview />
      <FinalCTA />
    </>
  )
}
