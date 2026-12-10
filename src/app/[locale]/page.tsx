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
  Testimonials,
  Figures,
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
      <Sectors c={c.sectors} />
      <Band c={c.band1} id='band-1' tone='ink' />
      <Why c={c.why} />
      <Cases c={c.cases} />
      <Testimonials c={c.testimonials} />
      <Figures c={c.figures} />
      <Process c={c.process} />
      <Band c={c.band2} id='band-2' tone='signal' />
      <FaqSection c={c.faq} />
      <FinalCta c={c.final} />
    </>
  )
}
