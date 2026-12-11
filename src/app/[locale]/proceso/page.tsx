import { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { PAGES } from '@/content/pages'
import { PageHero, FaqSection, FinalCta } from '@/components/editorial/sections'
import { CtaText, SectionMeta } from '@/components/editorial/cta'
import { FadeUp, DrawRule } from '@/components/editorial/motion'

interface Props {
  params: Promise<{ locale: string }>
}

const lang = (locale: string) => (locale in HOME ? locale : 'es') as Lang

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMeta(locale, '/proceso', PAGES[lang(locale)].process.meta)
}

export default async function ProcessPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const h = HOME[lang(locale)]
  const c = PAGES[lang(locale)].process

  return (
    <>
      <PageHero c={c.hero} id='process' />

      <section className='wrap pt-24 lg:pt-32'>
        <SectionMeta label={c.stepsLabel} right={`0${c.steps.length}`} className='text-steel' />
        <ol className='mt-12'>
          {c.steps.map((s, i) => (
            <li key={s.title} className='group'>
              <DrawRule />
              <FadeUp className='grid-12 gap-y-8 py-12 lg:py-20'>
                <div className='display col-span-3 text-figure leading-[0.8] transition-colors duration-500 group-hover:text-signal lg:col-span-2'>
                  {i + 1}
                </div>
                <div className='col-span-9 lg:col-span-4'>
                  <p className='label text-signal'>{s.when}</p>
                  <h2 className='display mt-4 text-5xl lg:text-7xl'>{s.title}</h2>
                  <p className='serif mt-6 max-w-[22ch] text-2xl leading-tight lg:text-3xl'>{s.lead}</p>
                </div>
                <div className='col-span-12 lg:col-span-5 lg:col-start-8'>
                  <p className='label text-steel'>{c.cols.what}</p>
                  <ul className='mt-3'>
                    {s.what.map((w) => (
                      <li key={w} className='border-t border-ink/15 py-2.5'>
                        {w}
                      </li>
                    ))}
                  </ul>
                  <dl className='mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2'>
                    <div>
                      <dt className='label text-steel'>→ {c.cols.output}</dt>
                      <dd className='mt-2 font-medium'>{s.output}</dd>
                    </div>
                    <div>
                      <dt className='label text-steel'>{c.cols.you}</dt>
                      <dd className='mt-2 text-steel'>{s.you}</dd>
                    </div>
                  </dl>
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>
        <DrawRule />
        <div className='mt-10 flex justify-end'>
          <CtaText id='process-steps'>{c.cta}</CtaText>
        </div>
      </section>

      <div className='-mt-8 lg:-mt-16'>
        <FaqSection c={{ ...h.faq, label: c.faqLabel }} />
      </div>
      <FinalCta c={h.final} />
    </>
  )
}
