import { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { CASES } from '@/content/cases'
import { CaseOmio, Cases, FinalCta } from '@/components/editorial/sections'
import { CtaPrimary, CtaText, SectionMeta } from '@/components/editorial/cta'
import { RevealLines, FadeUp } from '@/components/editorial/motion'

interface CasesPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: CasesPageProps): Promise<Metadata> {
  const { locale } = await params
  return pageMeta(locale, '/casos', {
    title: locale === 'es' ? 'Casos: resultados reales en industria' : 'Cases: real results in manufacturing',
    description:
      locale === 'es'
        ? 'Caso real de OMIO Atelier: 45 % menos tiempo en presupuestos y ofertas, 30 % menos con proveedores y 60 % menos en gestión comercial gracias a IA a medida.'
        : 'Real case, OMIO Atelier: 45% less time on quotes and offers, 30% less with suppliers and 60% less on sales follow-up thanks to made-to-measure AI.'
  })
}

export default async function CasesPage({ params }: CasesPageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = (locale in HOME ? locale : 'es') as Lang
  const h = HOME[lang]
  const c = CASES[lang]

  return (
    <>
      <section className='wrap pt-28 lg:pt-36'>
        <SectionMeta label={c.hero.label} right={c.hero.right} className='text-steel' />
        <h1 className='display text-hero mt-10 lg:mt-14'>
          <span className='block overflow-hidden pb-[0.08em]'>
            <span className='rise block'>{c.hero.line1}</span>
          </span>
          <span className='block overflow-hidden pb-[0.08em] lg:pl-[12vw]'>
            <span className='rise serif block text-signal' style={{ animationDelay: '0.08s' }}>
              {c.hero.accent}
            </span>
          </span>
        </h1>
        <div className='grid-12 mt-14 gap-y-8 border-t border-ink/15 pt-6'>
          <p className='col-span-12 max-w-md text-lg leading-snug md:col-span-6 lg:col-span-4 lg:text-xl'>
            {c.hero.intro}
          </p>
          <div className='col-span-12 flex flex-col items-start gap-6 md:col-span-6 md:items-end lg:col-span-6 lg:col-start-7 lg:flex-row lg:items-center lg:justify-end'>
            <CtaText id='cases-hero-calculator' href='/#calculadora'>
              {c.hero.secondary}
            </CtaText>
            <CtaPrimary id='cases-hero'>{c.hero.cta}</CtaPrimary>
          </div>
        </div>
      </section>

      <div className='-mt-8 lg:-mt-16'>
        <CaseOmio c={{ ...h.omio, label: c.omioLabel }} quote={h.testimonials.featured} />
      </div>
      <div className='wrap mt-10 flex justify-end'>
        <CtaText id='cases-omio-page' href='/casos/omio-atelier'>
          {lang === 'es' ? 'Leer el caso completo de OMIO' : 'Read the full OMIO case'}
        </CtaText>
      </div>

      <section className='wrap pt-32 lg:pt-48'>
        <SectionMeta label={c.scope.label} className='text-steel' />
        <div className='grid-12 mt-12 gap-y-12'>
          <h2 className='display text-big col-span-12 lg:col-span-5'>
            <RevealLines
              lines={[
                c.scope.title,
                <span key='a' className='serif text-signal'>
                  {c.scope.accent}
                </span>
              ]}
            />
          </h2>
          <ol className='col-span-12 lg:col-span-6 lg:col-start-7'>
            {c.scope.items.map((it, i) => (
              <FadeUp key={it.area}>
                <li className='grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ink/15 py-6 sm:grid-cols-[3rem_14rem_1fr]'>
                  <span className='label pt-1 text-steel'>{String(i + 1).padStart(2, '0')}</span>
                  <span className='text-xl font-medium tracking-tight'>{it.area}</span>
                  <span className='col-start-2 mt-2 text-steel sm:col-start-3 sm:mt-0'>{it.text}</span>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      <Cases c={{ ...h.cases, label: c.casesLabel }} />
      <div className='-mt-32 lg:-mt-48'>
        <FinalCta c={h.final} />
      </div>
    </>
  )
}
