import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { ContactHero } from '@/components/sections/contact/ContactHero'
import { ContactForm } from '@/components/sections/contact/ContactForm'
import { ContactInfo } from '@/components/sections/contact/ContactInfo'

interface ContactPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    title: locale === 'es' ? 'Contacto | AIVO' : 'Contact | AIVO',
    description:
      locale === 'es'
        ? 'Hablemos de tu proyecto. Agenda una Discovery Call o envíanos un mensaje.'
        : "Let's talk about your project. Schedule a Discovery Call or send us a message."
  }
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <ContactHero />
      <section className='section-padding bg-white'>
        <div className='container-custom'>
          <div className='grid gap-12 lg:grid-cols-5'>
            <div className='lg:col-span-3'>
              <ContactForm />
            </div>
            <div className='lg:col-span-2'>
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
