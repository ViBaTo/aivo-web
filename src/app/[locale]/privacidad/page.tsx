import { pageAlternates } from '@/lib/seo'
import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { FadeIn } from '@/components/animations'
import { SITE_CONFIG } from '@/lib/constants'

interface PrivacyPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    alternates: pageAlternates(locale, '/privacidad'),
    title:
      locale === 'es'
        ? 'Política de Privacidad'
        : 'Privacy Policy'
  }
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <section className='section-padding bg-white pt-32'>
      <div className='container-custom'>
        <FadeIn className='mx-auto max-w-3xl'>
          <h1 className='font-display text-4xl font-bold text-black'>
            {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
          </h1>

          <div className='mt-8 space-y-6 text-gray-600'>
            <p>
              <strong>Última actualización:</strong> Enero 2024
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              1. Responsable del tratamiento
            </h2>
            <p>
              <strong>Identidad:</strong> {SITE_CONFIG.legal.company}
              <br />
              <strong>CIF:</strong> {SITE_CONFIG.legal.cif}
              <br />
              <strong>Dirección:</strong> {SITE_CONFIG.legal.address}
              <br />
              <strong>Email:</strong> {SITE_CONFIG.contact.email}
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              2. Datos que recopilamos
            </h2>
            <p>
              Recopilamos los datos que nos proporcionas voluntariamente a
              través de nuestros formularios de contacto:
            </p>
            <ul className='list-disc pl-6 space-y-2'>
              <li>Nombre y apellidos</li>
              <li>Dirección de correo electrónico</li>
              <li>Teléfono de contacto</li>
              <li>Nombre de empresa</li>
              <li>Información sobre tu proyecto o consulta</li>
            </ul>

            <h2 className='font-display text-2xl font-bold text-black'>
              3. Finalidad del tratamiento
            </h2>
            <p>Utilizamos tus datos para:</p>
            <ul className='list-disc pl-6 space-y-2'>
              <li>Responder a tus consultas y solicitudes de información</li>
              <li>
                Enviarte propuestas comerciales relacionadas con tu consulta
              </li>
              <li>Gestionar nuestra relación comercial</li>
              <li>
                Enviarte comunicaciones sobre nuestros servicios (solo si das tu
                consentimiento)
              </li>
            </ul>

            <h2 className='font-display text-2xl font-bold text-black'>
              4. Base legal
            </h2>
            <p>El tratamiento de tus datos se basa en:</p>
            <ul className='list-disc pl-6 space-y-2'>
              <li>Tu consentimiento expreso al enviar el formulario</li>
              <li>El interés legítimo de responder a tu solicitud</li>
              <li>La ejecución de un contrato o medidas precontractuales</li>
            </ul>

            <h2 className='font-display text-2xl font-bold text-black'>
              5. Conservación de datos
            </h2>
            <p>
              Conservaremos tus datos mientras exista una relación comercial
              activa o hasta que solicites su supresión. Los datos de contacto
              se mantendrán durante un máximo de 3 años desde la última
              interacción.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              6. Tus derechos
            </h2>
            <p>
              Puedes ejercer los siguientes derechos enviando un email a{' '}
              {SITE_CONFIG.contact.email}:
            </p>
            <ul className='list-disc pl-6 space-y-2'>
              <li>
                <strong>Acceso:</strong> Conocer qué datos tenemos sobre ti
              </li>
              <li>
                <strong>Rectificación:</strong> Corregir datos inexactos
              </li>
              <li>
                <strong>Supresión:</strong> Eliminar tus datos
              </li>
              <li>
                <strong>Oposición:</strong> Oponerte al tratamiento
              </li>
              <li>
                <strong>Portabilidad:</strong> Recibir tus datos en formato
                estructurado
              </li>
              <li>
                <strong>Limitación:</strong> Limitar el tratamiento en
                determinadas circunstancias
              </li>
            </ul>

            <h2 className='font-display text-2xl font-bold text-black'>
              7. Seguridad
            </h2>
            <p>
              Implementamos medidas técnicas y organizativas apropiadas para
              proteger tus datos contra el acceso no autorizado, alteración,
              divulgación o destrucción.
            </p>

            <h2 className='font-display text-2xl font-bold text-black'>
              8. Contacto
            </h2>
            <p>
              Para cualquier duda sobre esta política o el tratamiento de tus
              datos, puedes contactarnos en {SITE_CONFIG.contact.email}.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
