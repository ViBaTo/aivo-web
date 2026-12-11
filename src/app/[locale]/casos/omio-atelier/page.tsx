import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { LANDINGS } from '@/content/landings'
import { LandingPage } from '@/components/editorial/LandingPage'
import { ArticleJsonLd } from '@/components/seo'
import { SITE_CONFIG } from '@/lib/constants'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }
const lang = (l: string) => ((l in HOME ? l : 'es') as Lang)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = LANDINGS.omio[lang(locale)]
  return pageMeta(locale, c.path, c.meta)
}

export default async function OmioCasePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = LANDINGS.omio[lang(locale)]
  const es = lang(locale) === 'es'

  return (
    <>
      <ArticleJsonLd
        title={c.meta.title}
        description={c.meta.description}
        publishedAt='2026-12-11'
        author={SITE_CONFIG.brand}
        url={`${SITE_CONFIG.url}/${locale}${c.path}`}
      />
      <LandingPage
        c={c}
        h={HOME[lang(locale)]}
        locale={locale}
        crumbs={[
          { name: es ? 'Inicio' : 'Home', path: '' },
          { name: es ? 'Casos' : 'Cases', path: '/casos' },
          { name: 'OMIO Atelier', path: c.path }
        ]}
        extraLink={{
          href: '/automatizar-presupuestos-con-ia',
          label: es ? 'Cómo automatizamos presupuestos con IA' : 'How we automate quotes with AI'
        }}
      />
    </>
  )
}
