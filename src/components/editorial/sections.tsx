import { SITE_CONFIG } from '@/lib/constants'
import type { HomeContent } from '@/content/home'
import { CtaPrimary, CtaText, CtaTicker, SectionMeta } from './cta'
import { RevealLines, FadeUp, DrawRule, CountUp } from './motion'
import { Faq } from './Faq'
import { Calculator } from './Calculator'
import { LeadForm } from './LeadForm'
import { Suspense } from 'react'

type C = HomeContent

/* (00) HERO ------------------------------------------------------------ */
export function Hero({ c }: { c: C['hero'] }) {
  return (
    <section className='wrap flex min-h-[100svh] flex-col pt-24 pb-8 lg:pt-28'>
      <SectionMeta label={c.label} right='AIVO by VIBATO' className='text-steel' />

      {/* CSS-only reveal: the main headline never waits for JavaScript */}
      <h1 className='display text-hero mt-10 lg:mt-14'>
        {[c.line1, c.line2].map((l, i) => (
          <span key={l} className='block overflow-hidden pb-[0.08em]'>
            <span className='rise block' style={{ animationDelay: `${i * 0.08}s` }}>
              {l}
            </span>
          </span>
        ))}
        <span className='block overflow-hidden pb-[0.08em] lg:pl-[16vw]'>
          <span className='rise serif block text-signal' style={{ animationDelay: '0.16s' }}>
            {c.accent}
          </span>
        </span>
      </h1>

      <div className='grid-12 mt-auto gap-y-8 pt-14'>
        <div className='col-span-12 md:col-span-6 lg:col-span-4'>
          <p className='max-w-md text-lg leading-snug lg:text-xl'>{c.intro}</p>
        </div>
        <div className='col-span-12 flex flex-col items-start gap-6 md:col-span-6 md:items-end lg:col-span-6 lg:col-start-7 lg:flex-row lg:items-center lg:justify-end'>
          <CtaText id='hero-calculator' href='/#calculadora'>
            {c.ctaSecondary}
          </CtaText>
          <CtaPrimary id='hero'>{c.cta}</CtaPrimary>
        </div>
      </div>

      <div className='mt-10 flex flex-col gap-4 border-t border-ink/15 pt-4 lg:flex-row lg:items-baseline lg:justify-between'>
        <p className='text-lg'>
          <span className='serif text-xl'>&ldquo;{c.proof.quote}&rdquo;</span>
          <span className='label ml-3 text-steel'>{c.proof.by}</span>
        </p>
        <div className='label flex flex-wrap gap-x-8 gap-y-2 text-steel'>
          {c.meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* TICKER --------------------------------------------------------------- */
export function Ticker({ items }: { items: string[] }) {
  return <CtaTicker items={items} id='ticker' />
}

/* (01) PROBLEM --------------------------------------------------------- */
export function Problem({ c }: { c: C['problem'] }) {
  return (
    <section className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} right={`0${c.items.length}`} className='text-steel' />
      <ol className='mt-12 lg:mt-16'>
        {c.items.map((it, i) => (
          <li key={i}>
            <DrawRule />
            <FadeUp className='grid-12 gap-y-3 py-8 lg:py-10'>
              <span className='label col-span-12 pt-2 text-steel lg:col-span-1'>0{i + 1}</span>
              <h3 className='display col-span-12 text-4xl lg:col-span-7 lg:text-6xl'>{it.title}</h3>
              <p className='col-span-12 max-w-sm self-end text-steel lg:col-span-3 lg:col-start-10'>{it.detail}</p>
            </FadeUp>
          </li>
        ))}
      </ol>
      <DrawRule />
      <div className='grid-12 gap-y-10 pt-24 lg:pt-36'>
        <h2 className='serif col-span-12 text-mega leading-[0.95] lg:col-span-9'>
          <RevealLines lines={[c.closing]} />
        </h2>
        <div className='col-span-12 self-end lg:col-span-3 lg:text-right'>
          <CtaText id='problem'>{c.cta}</CtaText>
        </div>
      </div>
    </section>
  )
}

/* (02) CALCULATOR ------------------------------------------------------ */
export function CalculatorSection({ c }: { c: C['calculator'] }) {
  return (
    <section id='calculadora' className='mt-32 scroll-mt-16 bg-ink text-paper lg:mt-48'>
      <div className='wrap py-24 lg:py-32'>
        <SectionMeta label={c.label} className='text-steel' />
        <div className='grid-12 mt-12 gap-y-8'>
          <h2 className='display text-mega col-span-12 lg:col-span-8'>
            <RevealLines lines={[c.title, <span key='a' className='serif'>{c.accent}</span>]} />
          </h2>
          <p className='col-span-12 max-w-sm self-end text-steel lg:col-span-3 lg:col-start-10'>{c.intro}</p>
        </div>
        <Calculator c={c} />
      </div>
    </section>
  )
}

/* (03) REAL CASE ------------------------------------------------------- */
export function CaseOmio({ c, quote }: { c: C['omio']; quote: C['testimonials']['featured'] }) {
  return (
    <section id='caso-omio' className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} className='text-steel' />
      <div className='grid-12 mt-12 gap-y-8'>
        <h2 className='display text-mega col-span-12 lg:col-span-8'>
          <RevealLines lines={[c.title, <span key='a' className='serif text-signal'>{c.accent}</span>]} />
        </h2>
        <p className='col-span-12 max-w-sm self-end text-steel lg:col-span-3 lg:col-start-10'>{c.intro}</p>
      </div>

      <div className='grid-12 mt-16 gap-y-12 lg:mt-24'>
        {c.figures.map((f) => (
          <div key={f.text} className='col-span-12 border-l border-ink/20 pl-5 sm:col-span-6 lg:col-span-3'>
            <p className='display leading-[0.8]' style={{ fontSize: 'clamp(4.5rem, 9.5vw, 11rem)' }}>
              {f.prefix}
              <CountUp to={f.value} />
              {f.unit && <span className='serif ml-1 text-[0.45em] text-signal'>{f.unit}</span>}
            </p>
            <p className='mt-6 max-w-[24ch]'>{f.text}</p>
          </div>
        ))}
      </div>

      <figure className='grid-12 mt-24 gap-y-6 border-t border-ink/15 pt-10 lg:mt-32'>
        <span aria-hidden className='serif col-span-12 text-[8rem] leading-[0.5] text-signal lg:col-span-2 lg:text-[12rem]'>
          &ldquo;
        </span>
        <div className='col-span-12 lg:col-span-9'>
          <blockquote className='serif text-big leading-[1.02]'>{quote.quote}</blockquote>
          <figcaption className='label mt-8 flex gap-6 text-steel'>
            <span className='text-ink'>{quote.author}</span>
            <span>{quote.role}</span>
          </figcaption>
        </div>
      </figure>
      <div className='mt-12 flex justify-end'>
        <CtaText id='case-omio'>{c.cta}</CtaText>
      </div>
    </section>
  )
}

/* (04) SECTORS --------------------------------------------------------- */
export function Sectors({ c }: { c: C['sectors'] }) {
  return (
    <section id='soluciones' className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} right={c.items.map((s) => s.name.split(' ')[0]).join(' / ')} className='text-steel' />
      <h2 className='display text-mega mt-12'>
        <RevealLines lines={[c.title, <span key='a' className='serif'>{c.titleAccent}</span>]} />
      </h2>

      <div className='mt-20 lg:mt-28'>
        {c.items.map((s, i) => (
          <div key={s.name} className='group'>
            <DrawRule />
            <div className='grid-12 gap-y-6 py-12 lg:py-16'>
              <div className='display col-span-3 text-figure leading-[0.8] transition-colors duration-500 group-hover:text-signal lg:col-span-2'>
                {i + 1}
              </div>
              <div className='col-span-9 lg:col-span-5'>
                <p className='label text-steel'>({s.name})</p>
                <h3 className='display mt-4 text-3xl lg:text-5xl'>{s.lead}</h3>
              </div>
              <ul className='col-span-12 columns-1 gap-6 text-[0.95rem] sm:columns-2 lg:col-span-4 lg:col-start-9 lg:pt-8'>
                {s.capabilities.map((cap) => (
                  <li key={cap} className='break-inside-avoid border-t border-ink/15 py-2'>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <DrawRule />
      </div>
      <div className='mt-10 flex justify-end'>
        <CtaText id='sectors'>{c.cta}</CtaText>
      </div>
    </section>
  )
}

/* CTA BAND ------------------------------------------------------------- */
export function Band({
  c,
  id,
  tone
}: {
  c: { title: string; accent: string; cta: string }
  id: string
  tone: 'ink' | 'signal'
}) {
  const dark = tone === 'ink'
  return (
    <section className={dark ? 'mt-32 bg-ink text-paper lg:mt-48' : 'mt-32 bg-signal text-ink lg:mt-48'}>
      <div className='wrap grid-12 gap-y-10 py-24 lg:py-36'>
        <h2 className='display col-span-12 text-mega lg:col-span-9'>
          <RevealLines lines={[c.title, <span key='a' className='serif'>{c.accent}</span>]} />
        </h2>
        <div className='col-span-12 self-end lg:col-span-3 lg:justify-self-end'>
          <CtaPrimary id={id} tone={dark ? 'signal' : 'ink'}>
            {c.cta}
          </CtaPrimary>
        </div>
      </div>
    </section>
  )
}

/* (03) WHY ------------------------------------------------------------- */
export function Why({ c }: { c: C['why'] }) {
  return (
    <section className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} className='text-steel' />
      <FadeUp>
        <p className='display mt-12 max-w-[22ch] text-big leading-[1] lg:mt-16'>{c.manifesto}</p>
      </FadeUp>
      <div className='grid-12 mt-20 gap-y-10 lg:mt-28'>
        {c.principles.map((p, i) => (
          <FadeUp key={p.n} delay={i * 0.1} className='col-span-12 border-t border-ink/15 pt-6 md:col-span-4'>
            <p className='label text-signal'>({p.n})</p>
            <h3 className='display mt-6 text-3xl'>{p.title}</h3>
            <p className='mt-4 max-w-xs text-steel'>{p.text}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

/* (04) CASES ----------------------------------------------------------- */
export function Cases({ c }: { c: C['cases'] }) {
  return (
    <section id='casos' className='mt-32 bg-ink text-paper lg:mt-48'>
      <div className='wrap pt-24 pb-24 lg:pt-32 lg:pb-32'>
        <SectionMeta label={c.label} right={c.note} className='text-steel' />
        {c.items.map((k, i) => (
          <article key={k.title} className='grid-12 gap-y-8 border-b border-paper/15 py-16 lg:py-24'>
            <div className='col-span-12 lg:col-span-6'>
              <p className='label text-steel'>
                {String(i + 1).padStart(2, '0')} — {k.sector} — <span className='text-signal'>{c.note}</span>
              </p>
              <h3 className='display mt-6 text-big'>{k.title}</h3>
            </div>
            <div className='col-span-12 lg:col-span-5 lg:col-start-8'>
              <p className='serif text-3xl leading-tight lg:text-4xl'>{k.problem}</p>
              <ul className='mt-10'>
                {k.points.map((p, j) => (
                  <li key={p} className='flex gap-6 border-t border-paper/15 py-3'>
                    <span className='label pt-1 text-steel'>{String.fromCharCode(97 + j)}</span>
                    {p}
                  </li>
                ))}
              </ul>
              <CtaText id={`case-${i + 1}`} className='mt-10'>
                {c.cta}
              </CtaText>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* (05) TESTIMONIALS ---------------------------------------------------- */
export function Testimonials({ c }: { c: C['testimonials'] }) {
  return (
    <section className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} className='text-steel' />
      <figure className='mt-16 lg:mt-24'>
        <span aria-hidden className='serif block text-[10rem] leading-[0.5] text-signal lg:text-[16rem]'>
          &ldquo;
        </span>
        <blockquote className='serif mt-6 max-w-[24ch] text-mega leading-[1]'>
          <RevealLines lines={[c.featured.quote]} />
        </blockquote>
        <figcaption className='label mt-10 flex gap-6 text-steel'>
          <span className='text-ink'>{c.featured.author}</span>
          <span>{c.featured.role}</span>
        </figcaption>
      </figure>

      {c.items.length > 0 && (
      <div className='mt-24 lg:mt-36'>
        {c.items.map((t, i) => (
          <FadeUp key={i}>
            <DrawRule />
            <div className='grid-12 gap-y-4 py-10'>
              <div className='col-span-12 lg:col-span-4'>
                <p className='display text-2xl'>{t.company}</p>
                <p className='label mt-2 text-steel'>{t.sector}</p>
              </div>
              <blockquote className='col-span-12 lg:col-span-7 lg:col-start-6'>
                <p className='serif text-3xl leading-tight lg:text-[2.6rem]'>&ldquo;{t.quote}&rdquo;</p>
                <footer className='label mt-5 text-steel'>{t.author}</footer>
              </blockquote>
            </div>
          </FadeUp>
        ))}
        <DrawRule />
      </div>
      )}
      <div className='mt-16 flex justify-end'>
        <CtaText id='testimonials'>{c.cta}</CtaText>
      </div>
    </section>
  )
}

/* (07) PROCESS --------------------------------------------------------- */
export function Process({ c }: { c: C['process'] }) {
  return (
    <section id='proceso' className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} right={`0${c.steps.length}`} className='text-steel' />
      <h2 className='display text-mega mt-12'>
        <RevealLines lines={[c.title, <span key='a' className='serif'>{c.accent}</span>]} />
      </h2>
      <ol className='grid-12 mt-20 gap-y-14 lg:mt-28'>
        {c.steps.map((s, i) => (
          <li key={s.title} className='col-span-12 sm:col-span-6 lg:col-span-3'>
            <FadeUp delay={i * 0.1}>
              <DrawRule />
              <div className='flex items-baseline justify-between pt-4'>
                <span className='label text-steel'>{s.when}</span>
                <span className='label text-signal'>0{i + 1}</span>
              </div>
              <h3 className='display mt-12 text-5xl lg:text-6xl'>{s.title}</h3>
              <p className='mt-5 max-w-[26ch] text-steel'>{s.text}</p>
              <p className='label mt-8'>→ {s.output}</p>
            </FadeUp>
          </li>
        ))}
      </ol>
      <div className='mt-16 flex justify-end'>
        <CtaText id='process'>{c.cta}</CtaText>
      </div>
    </section>
  )
}

/* (08) FAQ ------------------------------------------------------------- */
export function FaqSection({ c }: { c: C['faq'] }) {
  return (
    <section className='wrap pt-32 lg:pt-48'>
      <SectionMeta label={c.label} className='text-steel' />
      <div className='grid-12 mt-12 gap-y-10'>
        <div className='col-span-12 lg:col-span-4'>
          <CtaText id='faq' href='/contacto'>
            {c.cta}
          </CtaText>
        </div>
        <div className='col-span-12 lg:col-span-8'>
          <Faq items={c.items} />
        </div>
      </div>
    </section>
  )
}

/* (09) FINAL CTA ------------------------------------------------------- */
export function FinalCta({ c }: { c: C['final'] }) {
  return (
    <section className='mt-32 bg-signal text-ink lg:mt-48'>
      <div className='wrap pt-20 pb-24 lg:pt-28 lg:pb-32'>
        <SectionMeta label={c.label} />
        <h2 className='display text-hero mt-12'>
          <RevealLines lines={[c.title, <span key='a' className='serif'>{c.accent}</span>]} />
        </h2>
        <div className='grid-12 mt-16 gap-y-10'>
          <p className='col-span-12 max-w-md text-xl leading-snug lg:col-span-5'>{c.text}</p>
          <div className='col-span-12 flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7 lg:items-end'>
            <CtaPrimary id='final' tone='ink' className='w-full justify-between lg:w-auto'>
              {c.cta}
            </CtaPrimary>
            <p className='text-lg'>
              {c.secondary}{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className='link-underline font-medium'>
                {SITE_CONFIG.contact.email}
              </a>
            </p>
          </div>
        </div>
        <div className='label mt-16 flex gap-8 border-t border-ink/25 pt-4'>
          {c.trust.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* CONTACT PAGE --------------------------------------------------------- */
export function ContactSection({ c }: { c: C['contact'] }) {
  return (
    <section className='wrap pt-24 pb-24 lg:pt-28 lg:pb-32'>
      <SectionMeta label={c.label} className='text-steel' />
      <div className='grid-12 mt-10 gap-y-16 lg:mt-14'>
        <div className='col-span-12 lg:col-span-5'>
          <h1 className='display text-mega'>
            {c.title} <span className='serif block text-signal'>{c.accent}</span>
          </h1>
          <p className='mt-8 max-w-sm text-lg leading-snug'>{c.text}</p>
          <div className='mt-12 border-t border-ink/15 pt-6'>
            <p className='label text-steel'>{c.direct}</p>
            <ul className='mt-4 space-y-2 text-xl'>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className='link-underline' data-cta='contact-email'>
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.calendly}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='link-underline'
                  data-cta='contact-calendar'
                >
                  {c.calendar} ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className='col-span-12 lg:col-span-6 lg:col-start-7'>
          <Suspense fallback={null}>
            <LeadForm c={c} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}

/* SECONDARY PAGE HERO -------------------------------------------------- */
export function PageHero({
  c,
  id,
  secondaryHref = '/#calculadora'
}: {
  c: { label: string; right: string; line1: string; accent: string; intro: string; cta: string; secondary: string }
  id: string
  secondaryHref?: string
}) {
  return (
    <section className='wrap pt-28 lg:pt-36'>
      <SectionMeta label={c.label} right={c.right} className='text-steel' />
      <h1 className='display text-hero mt-10 lg:mt-14'>
        <span className='block overflow-hidden pb-[0.08em]'>
          <span className='rise block'>{c.line1}</span>
        </span>
        <span className='block overflow-hidden pb-[0.08em] lg:pl-[12vw]'>
          <span className='rise serif block text-signal' style={{ animationDelay: '0.08s' }}>
            {c.accent}
          </span>
        </span>
      </h1>
      <div className='grid-12 mt-14 gap-y-8 border-t border-ink/15 pt-6'>
        <p className='col-span-12 max-w-md text-lg leading-snug md:col-span-6 lg:col-span-4 lg:text-xl'>{c.intro}</p>
        <div className='col-span-12 flex flex-col items-start gap-6 md:col-span-6 md:items-end lg:col-span-6 lg:col-start-7 lg:flex-row lg:items-center lg:justify-end'>
          <CtaText id={`${id}-hero-secondary`} href={secondaryHref}>
            {c.secondary}
          </CtaText>
          <CtaPrimary id={`${id}-hero`}>{c.cta}</CtaPrimary>
        </div>
      </div>
    </section>
  )
}
