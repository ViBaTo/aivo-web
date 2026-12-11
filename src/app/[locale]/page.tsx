import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { pageAlternates } from '@/lib/seo'
import { FAQJsonLd } from '@/components/seo'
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

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  return { alternates: pageAlternates(locale) }
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = HOME[(locale as Lang) in HOME ? (locale as Lang) : 'es']

  return (
    <>
      <FAQJsonLd questions={c.faq.items.map((i) => ({ question: i.q, answer: i.a }))} />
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
