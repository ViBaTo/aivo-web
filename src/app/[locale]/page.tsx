import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import {
  Hero,
  Ticker,
  Problem,
  Sectors,
  Band,
  Why,
  Cases,
  CaseOmio,
  CalculatorSection,
  Process,
  FaqSection,
  FinalCta
} from '@/components/editorial/sections'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = HOME[(locale as Lang) in HOME ? (locale as Lang) : 'es']

  return (
    <>
      <Hero c={c.hero} />
      <Ticker items={c.ticker} />
      <Problem c={c.problem} />
      <CalculatorSection c={c.calculator} />
      <CaseOmio c={c.omio} quote={c.testimonials.featured} />
      <Sectors c={c.sectors} />
      <Band c={c.band1} id='band-1' tone='ink' />
      <Cases c={c.cases} />
      <Process c={c.process} />
      <Why c={c.why} />
      <Band c={c.band2} id='band-2' tone='signal' />
      <FaqSection c={c.faq} />
      <FinalCta c={c.final} />
    </>
  )
}
