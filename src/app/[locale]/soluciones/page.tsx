import { ServiceJsonLd } from '@/components/seo'
import { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { PAGES } from '@/content/pages'
import { PageHero, Sectors, Cases, FinalCta } from '@/components/editorial/sections'
import { CtaText, SectionMeta } from '@/components/editorial/cta'
import { RevealLines, FadeUp } from '@/components/editorial/motion'

interface Props {
  params: Promise<{ locale: string }>
}

const lang = (locale: string) => (locale in HOME ? locale : 'es') as Lang

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMeta(locale, '/soluciones', PAGES[lang(locale)].solutions.meta)
}

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const h = HOME[lang(locale)]
  const c = PAGES[lang(locale)].solutions

  return (
    <>
      <ServiceJsonLd name={c.meta.title} description={c.meta.description} locale={locale} />
      <PageHero c={c.hero} id='solutions' />
      <div className='-mt-8 lg:-mt-16'>
        <Sectors c={{ ...h.sectors, label: c.sectorsLabel }} />
      </div>

      <section className='wrap pt-32 lg:pt-48'>
        <SectionMeta label={c.stack.label} className='text-steel' />
        <div className='grid-12 mt-12 gap-y-8'>
          <h2 className='display text-mega col-span-12 lg:col-span-8'>
            <RevealLines
              lines={[
                c.stack.title,
                <span key='a' className='serif text-signal'>
                  {c.stack.accent}
                </span>
              ]}
            />
          </h2>
          <p className='col-span-12 max-w-sm self-end text-steel lg:col-span-3 lg:col-start-10'>{c.stack.text}</p>
        </div>
        <FadeUp>
          <ul className='mt-16 flex flex-wrap items-baseline gap-x-10 gap-y-4 border-y border-ink/15 py-10 lg:mt-24 lg:gap-x-16'>
            {c.stack.items.map((it, i) => (
              <li key={it} className={`display text-5xl lg:text-7xl ${i % 2 ? 'serif text-steel' : ''}`}>
                {it}
              </li>
            ))}
          </ul>
        </FadeUp>
        <div className='mt-10 flex flex-col items-end gap-6'>
          <CtaText id='solutions-quotes' href='/automatizar-presupuestos-con-ia'>
            {locale === 'es' ? 'Automatizar presupuestos con IA' : 'Automate quotes with AI'}
          </CtaText>
          <CtaText id='solutions-stack'>{c.stack.cta}</CtaText>
        </div>
      </section>

      <Cases c={{ ...h.cases, label: c.casesLabel }} />
      <div className='-mt-32 lg:-mt-48'>
        <FinalCta c={h.final} />
      </div>
    </>
  )
}
