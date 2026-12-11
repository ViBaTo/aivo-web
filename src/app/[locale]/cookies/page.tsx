import { pageAlternates } from '@/lib/seo'
import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'

interface CookiesPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: CookiesPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    alternates: pageAlternates(locale, '/cookies'),
    title:
      locale === 'es' ? 'Política de Cookies' : 'Cookie Policy'
  }
}

export default async function CookiesPage({ params }: CookiesPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <section className='section-padding bg-white pt-32'>
      <div className='container-custom'>
        <FadeIn className='mx-auto max-w-3xl'>
          <h1 className='font-display text-4xl font-bold text-black'>
            {locale === 'es' ? 'Política de Cookies' : 'Cookie Policy'}
          </h1>

          <div className='mt-8 space-y-6 text-gray-600'>
            <p>
              <strong>Última actualización:</strong> Enero 2024
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              1. ¿Qué son las cookies?
            </h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en tu
              dispositivo cuando visitas un sitio web. Se utilizan para recordar
              tus preferencias, mejorar tu experiencia de navegación y analizar
              el uso del sitio.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              2. ¿Qué tipos de cookies utilizamos?
            </h2>

            <h3 className='font-display text-xl font-semibold text-black mt-4'>
              Cookies técnicas (necesarias)
            </h3>
            <p>
              Son esenciales para el funcionamiento del sitio web. Permiten la
              navegación y el uso de funciones básicas.
            </p>

            <h3 className='font-display text-xl font-semibold text-black mt-4'>
              Cookies de análisis
            </h3>
            <p>
              Nos permiten analizar el comportamiento de los usuarios de forma
              anónima para mejorar la experiencia del sitio. Utilizamos{' '}
              {SITE_CONFIG.analytics.plausibleDomain
                ? 'Plausible Analytics'
                : 'Google Analytics'}{' '}
              para este propósito.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              3. ¿Cómo puedes gestionar las cookies?
            </h2>
            <p>
              Puedes configurar tu navegador para rechazar cookies o para que te
              avise cuando se envíen. Sin embargo, algunas partes del sitio
              podrían no funcionar correctamente sin cookies.
            </p>
            <p>
              Instrucciones para gestionar cookies en los principales
              navegadores:
            </p>
            <ul className='list-disc pl-6 space-y-2'>
              <li>
                <a
                  href='https://support.google.com/chrome/answer/95647'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-black underline hover:text-gray-600'
                >
                  Google Chrome
                </a>
              </li>
              <li>
                <a
                  href='https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-black underline hover:text-gray-600'
                >
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a
                  href='https://support.apple.com/es-es/guide/safari/sfri11471/mac'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-black underline hover:text-gray-600'
                >
                  Safari
                </a>
              </li>
              <li>
                <a
                  href='https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-black underline hover:text-gray-600'
                >
                  Microsoft Edge
                </a>
              </li>
            </ul>

            <h2 className='font-display text-2xl font-bold text-black'>
              4. Actualizaciones de esta política
            </h2>
            <p>
              Podemos actualizar esta política de cookies ocasionalmente. Te
              recomendamos revisarla periódicamente para estar informado sobre
              cómo utilizamos las cookies.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              5. Contacto
            </h2>
            <p>
              Si tienes alguna duda sobre nuestra política de cookies, puedes
              contactarnos en {SITE_CONFIG.contact.email}.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
