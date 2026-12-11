import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { HOME, type Lang } from '@/content/home'
import { LANDINGS } from '@/content/landings'
import { LandingPage } from '@/components/editorial/LandingPage'
import { ServiceJsonLd } from '@/components/seo'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }
const lang = (l: string) => ((l in HOME ? l : 'es') as Lang)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = LANDINGS.quotes[lang(locale)]
  return pageMeta(locale, c.path, c.meta)
}

export default async function QuotesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = LANDINGS.quotes[lang(locale)]
  const es = lang(locale) === 'es'

  return (
    <>
      <ServiceJsonLd name={c.meta.title} description={c.meta.description} locale={locale} />
      <LandingPage
        c={c}
        h={HOME[lang(locale)]}
        locale={locale}
        crumbs={[
          { name: es ? 'Inicio' : 'Home', path: '' },
          { name: es ? 'Soluciones' : 'Solutions', path: '/soluciones' },
          { name: c.meta.title, path: c.path }
        ]}
        extraLink={{
          href: '/casos/omio-atelier',
          label: es ? 'Ver el caso completo de OMIO Atelier' : 'See the full OMIO Atelier case'
        }}
      />
    </>
  )
}
