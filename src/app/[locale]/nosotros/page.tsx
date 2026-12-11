import { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { PAGES } from '@/content/pages'
import { PageHero, Why, FinalCta } from '@/components/editorial/sections'
import { CtaText, SectionMeta } from '@/components/editorial/cta'
import { RevealLines, FadeUp } from '@/components/editorial/motion'

interface Props {
  params: Promise<{ locale: string }>
}

const lang = (locale: string) => (locale in HOME ? locale : 'es') as Lang

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMeta(locale, '/nosotros', PAGES[lang(locale)].about.meta)
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const h = HOME[lang(locale)]
  const c = PAGES[lang(locale)].about
  const q = h.testimonials.featured

  return (
    <>
      <PageHero c={c.hero} id='about' secondaryHref='/casos' />
      <div className='-mt-8 lg:-mt-16'>
        <Why c={{ ...h.why, label: c.whyLabel }} />
      </div>

      <section className='mt-32 bg-ink text-paper lg:mt-48'>
        <div className='wrap pt-24 pb-24 lg:pt-32 lg:pb-32'>
          <SectionMeta label={c.story.label} className='text-steel' />
          <div className='grid-12 mt-12 gap-y-12'>
            <h2 className='display text-mega col-span-12 lg:col-span-5'>
              <RevealLines
                lines={[
                  c.story.title,
                  <span key='a' className='serif text-signal'>
                    {c.story.accent}
                  </span>
                ]}
              />
            </h2>
            <div className='col-span-12 lg:col-span-6 lg:col-start-7'>
              {c.story.paragraphs.map((p, i) => (
                <FadeUp key={i}>
                  <p className={i === 0 ? 'serif text-3xl leading-tight lg:text-4xl' : 'mt-8 max-w-xl text-lg text-paper/70'}>
                    {p}
                  </p>
                </FadeUp>
              ))}
              <dl className='mt-14'>
                {c.story.facts.map((f) => (
                  <div key={f.k} className='flex flex-col gap-1 border-t border-paper/15 py-4 sm:flex-row sm:items-baseline sm:justify-between'>
                    <dt className='label text-steel'>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className='wrap pt-32 lg:pt-48'>
        <SectionMeta label={c.quoteLabel} className='text-steel' />
        <figure className='grid-12 mt-16 gap-y-6'>
          <span aria-hidden className='serif col-span-12 text-[8rem] leading-[0.5] text-signal lg:col-span-2 lg:text-[12rem]'>
            &ldquo;
          </span>
          <div className='col-span-12 lg:col-span-9'>
            <blockquote className='serif text-big leading-[1.02]'>{q.quote}</blockquote>
            <figcaption className='label mt-8 flex gap-6 text-steel'>
              <span className='text-ink'>{q.author}</span>
              <span>{q.role}</span>
            </figcaption>
          </div>
        </figure>
        <div className='mt-12 flex justify-end'>
          <CtaText id='about-quote' href='/casos'>
            {c.hero.secondary}
          </CtaText>
        </div>
      </section>

      <FinalCta c={h.final} />
    </>
  )
}
