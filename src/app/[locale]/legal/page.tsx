import { pageAlternates } from '@/lib/seo'
import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'

interface LegalPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: LegalPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    alternates: pageAlternates(locale, '/legal'),
    title: locale === 'es' ? 'Aviso Legal' : 'Legal Notice'
  }
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <section className='section-padding bg-white pt-32'>
      <div className='container-custom'>
        <FadeIn className='mx-auto max-w-3xl'>
          <h1 className='font-display text-4xl font-bold text-black'>
            {locale === 'es' ? 'Aviso Legal' : 'Legal Notice'}
          </h1>

          <div className='mt-8 space-y-6 text-gray-600'>
            <h2 className='font-display text-2xl font-bold text-black'>
              1. Datos identificativos
            </h2>
            <p>
              En cumplimiento del deber de información establecido en la Ley
              34/2002, de 11 de julio, de Servicios de la Sociedad de la
              Información y de Comercio Electrónico (LSSI-CE), se facilitan los
              siguientes datos:
            </p>
            <p>
              <strong>Titular:</strong> {SITE_CONFIG.legal.company}
              <br />
              <strong>CIF:</strong> {SITE_CONFIG.legal.cif}
              <br />
              <strong>Domicilio:</strong> {SITE_CONFIG.legal.address}
              <br />
              <strong>Email:</strong> {SITE_CONFIG.contact.email}
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              2. Objeto
            </h2>
            <p>
              El presente sitio web tiene por objeto facilitar información sobre
              los servicios de {SITE_CONFIG.name}, así como permitir el contacto
              entre los usuarios y la empresa.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              3. Propiedad intelectual e industrial
            </h2>
            <p>
              Todos los contenidos de este sitio web, incluyendo textos,
              fotografías, gráficos, imágenes, iconos, tecnología, software, así
              como su diseño gráfico y códigos fuente, constituyen una obra cuya
              propiedad pertenece a {SITE_CONFIG.legal.company}, sin que puedan
              entenderse cedidos al usuario ninguno de los derechos de
              explotación sobre los mismos más allá de lo estrictamente
              necesario para el correcto uso de la web.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              4. Condiciones de uso
            </h2>
            <p>
              El usuario se compromete a utilizar el sitio web, sus contenidos y
              servicios de conformidad con la Ley, el presente Aviso Legal, las
              buenas costumbres y el orden público. El usuario no empleará el
              sitio web con fines o efectos ilícitos o contrarios a lo
              establecido en este Aviso Legal.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              5. Exclusión de responsabilidad
            </h2>
            <p>
              {SITE_CONFIG.legal.company} no se hace responsable de los posibles
              daños o perjuicios que se pudieran derivar de interferencias,
              omisiones, interrupciones, virus informáticos, averías y/o
              desconexiones en el funcionamiento operativo del sistema
              electrónico o en los aparatos y equipos informáticos de los
              usuarios.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              6. Modificaciones
            </h2>
            <p>
              {SITE_CONFIG.legal.company} se reserva el derecho a efectuar sin
              previo aviso las modificaciones que considere oportunas en su web,
              pudiendo cambiar, suprimir o añadir tanto los contenidos y
              servicios que se presten a través de la misma como la forma en la
              que estos aparezcan presentados o localizados.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              7. Legislación aplicable y jurisdicción
            </h2>
            <p>
              La relación entre {SITE_CONFIG.legal.company} y el usuario se
              regirá por la normativa española vigente y cualquier controversia
              se someterá a los Juzgados y Tribunales de la ciudad de{' '}
              {SITE_CONFIG.location.city}.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
