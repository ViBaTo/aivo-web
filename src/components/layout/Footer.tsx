import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/routing'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { CTA_HREF } from '@/lib/cta'
import { getCurrentYear } from '@/lib/utils'

const PRODUCTS = [
  { name: 'FlipBook', url: 'https://flip.vibato.io' },
  { name: 'Dossier', url: 'https://dossier.vibato.io' }
] as const

export function Footer() {
  const t = useTranslations()
  const locale = useLocale()
  const es = locale === 'es'

  return (
    <footer className='overflow-hidden bg-ink pb-14 text-paper lg:pb-0'>
      <div className='wrap pt-20 lg:pt-28'>
        <div className='grid-12 gap-y-12'>
          <div className='col-span-12 lg:col-span-6'>
            <p className='label text-steel'>(∞) — {es ? 'Siguiente paso' : 'Next step'}</p>
            <Link
              href={CTA_HREF}
              data-cta='footer'
              className='group mt-6 block display text-big'
            >
              {es ? '¿Empezamos' : 'Shall we'}{' '}
              <span className='serif'>{es ? 'esta semana?' : 'start this week?'}</span>
              <span className='ml-4 inline-block text-signal transition-transform duration-500 group-hover:translate-x-3'>
                →
              </span>
            </Link>
          </div>

          <div className='col-span-6 lg:col-span-2 lg:col-start-8'>
            <p className='label text-steel'>{t('footer.navigation')}</p>
            <ul className='mt-5 space-y-2'>
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className='link-underline'>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href='/automatizar-presupuestos-con-ia' className='link-underline'>
                  {es ? 'Presupuestos con IA' : 'Quotes with AI'}
                </Link>
              </li>
              <li>
                <Link href='/casos/omio-atelier' className='link-underline'>
                  {es ? 'Caso OMIO Atelier' : 'OMIO Atelier case'}
                </Link>
              </li>
              <li>
                <Link href='/contacto' className='link-underline'>
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className='col-span-6 lg:col-span-3'>
            <p className='label text-steel'>{t('footer.contact')}</p>
            <ul className='mt-5 space-y-2'>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className='link-underline'>
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.location.mapsUrl} target='_blank' rel='noopener noreferrer' className='link-underline'>
                  {SITE_CONFIG.location.address}, {SITE_CONFIG.location.city}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.linkedin} target='_blank' rel='noopener noreferrer' className='link-underline'>
                  LinkedIn ↗
                </a>
              </li>
            </ul>
            <p className='label mt-10 text-steel'>{es ? 'Parte de VIBATO' : 'Part of VIBATO'}</p>
            <ul className='mt-5 space-y-2'>
              {PRODUCTS.map((p) => (
                <li key={p.name}>
                  <a href={p.url} target='_blank' rel='noopener noreferrer' className='link-underline'>
                    {p.name} ↗
                  </a>
                </li>
              ))}
              <li>
                <a href='https://vibato.io' target='_blank' rel='noopener noreferrer' className='link-underline'>
                  vibato.io ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='label mt-20 flex flex-col gap-3 border-t border-paper/15 pt-6 text-steel md:flex-row md:items-center md:justify-between'>
          <span>{t('footer.copyright', { year: getCurrentYear() })}</span>
          <span className='flex gap-6'>
            <Link href='/privacidad' className='link-underline'>{t('footer.privacy')}</Link>
            <Link href='/legal' className='link-underline'>{t('footer.legalNotice')}</Link>
            <Link href='/cookies' className='link-underline'>{t('footer.cookies')}</Link>
          </span>
          <span>39.47°N — 0.37°W</span>
        </div>
      </div>

      <div
        aria-hidden
        className='display select-none whitespace-nowrap px-2 pt-6 text-center leading-[0.75] text-paper'
        style={{ fontSize: 'clamp(8rem, 34vw, 38rem)' }}
      >
        AIVO<span className='text-signal'>.</span>
      </div>
    </footer>
  )
}
