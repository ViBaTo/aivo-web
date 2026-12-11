import type { Landing } from '@/content/landings'
import type { HomeContent } from '@/content/home'
import { SITE_CONFIG } from '@/lib/constants'
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo'
import { CaseOmio, FaqSection, FinalCta, PageHero } from './sections'
import { CtaText, SectionMeta } from './cta'
import { FadeUp, RevealLines } from './motion'

/**
 * Layout for pages that answer one concrete search. The summary block and the
 * FAQ are written so a search engine or an AI assistant can quote them as is.
 */
export function LandingPage({
  c,
  h,
  locale,
  crumbs,
  showOmio = true,
  extraLink
}: {
  c: Landing
  h: HomeContent
  locale: string
  crumbs: { name: string; path: string }[]
  showOmio?: boolean
  extraLink?: { href: string; label: string }
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={crumbs.map((cr) => ({ name: cr.name, url: `${SITE_CONFIG.url}/${locale}${cr.path}` }))}
      />
      <FAQJsonLd questions={c.faq.items.map((i) => ({ question: i.q, answer: i.a }))} />

      <PageHero c={c.hero} id={c.path.replace(/\W+/g, '-').slice(1)} />

      <section className='wrap pt-24 lg:pt-32'>
        <SectionMeta label={c.summary.label} className='text-steel' />
        <div className='grid-12 mt-10 gap-y-12'>
          <p className='serif col-span-12 text-3xl leading-[1.15] lg:col-span-8 lg:text-5xl'>{c.summary.text}</p>
          <dl className='col-span-12 self-end lg:col-span-3 lg:col-start-10'>
            {c.summary.facts.map((f) => (
              <div key={f.k} className='border-t border-ink/15 py-4'>
                <dt className='label text-steel'>{f.k}</dt>
                <dd className='mt-1 text-lg leading-snug'>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {showOmio && (
        <div className='-mt-8 lg:-mt-16'>
          <CaseOmio c={h.omio} quote={h.testimonials.featured} />
        </div>
      )}

      {c.sections.map((s) => (
        <section key={s.label} className='wrap pt-32 lg:pt-48'>
          <SectionMeta label={s.label} className='text-steel' />
          <div className='grid-12 mt-12 gap-y-12'>
            <h2 className='display text-big col-span-12 lg:col-span-5'>
              <RevealLines
                lines={[
                  s.title,
                  <span key='a' className='serif text-signal'>
                    {s.accent}
                  </span>
                ]}
              />
            </h2>
            <ol className='col-span-12 lg:col-span-6 lg:col-start-7'>
              {s.items.map((it, i) => (
                <FadeUp key={it.title}>
                  <li className='grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ink/15 py-6'>
                    <span className='label pt-2 text-steel'>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className='text-2xl font-medium tracking-tight'>{it.title}</h3>
                      <p className='mt-2 text-steel'>{it.text}</p>
                    </div>
                  </li>
                </FadeUp>
              ))}
            </ol>
          </div>
        </section>
      ))}

      {extraLink && (
        <div className='wrap mt-16 flex justify-end'>
          <CtaText id={`${c.path.slice(1).replace(/\W+/g, '-')}-link`} href={extraLink.href}>
            {extraLink.label}
          </CtaText>
        </div>
      )}

      <FaqSection c={c.faq} />
      <FinalCta c={h.final} />
    </>
  )
}
