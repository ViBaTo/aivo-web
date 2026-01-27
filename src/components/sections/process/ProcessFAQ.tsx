'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { FadeIn } from '@/components/animations'
import { cn } from '@/lib/utils'

interface FAQItem {
  question: string
  answer: string
}

const FAQ_ITEMS_ES: FAQItem[] = [
  {
    question: '¿Cuánto cuesta un proyecto de IA?',
    answer:
      'Cada proyecto es único, por lo que los costes varían. Después de la Discovery Call gratuita, te proporcionamos un presupuesto detallado sin compromiso. Nuestros proyectos suelen empezar desde 5.000€ para automatizaciones simples hasta 50.000€+ para soluciones empresariales completas.'
  },
  {
    question: '¿Cuánto tiempo lleva desarrollar una solución?',
    answer:
      'Depende de la complejidad. Un chatbot básico puede estar listo en 2-3 semanas. Soluciones más complejas con integraciones múltiples suelen llevar 8-12 semanas. Siempre trabajamos en sprints con entregas incrementales para que veas progreso desde el primer día.'
  },
  {
    question: '¿Necesito conocimientos técnicos para trabajar con vosotros?',
    answer:
      'No, en absoluto. Nos encargamos de toda la parte técnica. Solo necesitamos que nos expliques tu negocio y los problemas que quieres resolver. Traducimos tus necesidades en soluciones tecnológicas.'
  },
  {
    question: '¿Qué pasa si la solución no funciona como esperaba?',
    answer:
      'Trabajamos con metodología iterativa precisamente para evitar esto. Hacemos demos semanales y ajustamos según tu feedback. Si algo no funciona, lo cambiamos. No cobramos por cambios dentro del alcance acordado.'
  },
  {
    question: '¿Ofrecéis soporte después del lanzamiento?',
    answer:
      'Sí, siempre. Incluimos un periodo de soporte post-lanzamiento en todos los proyectos. Después, ofrecemos planes de mantenimiento y evolución para mantener tu solución actualizada y optimizada.'
  },
  {
    question: '¿Podéis integrar la IA con nuestros sistemas actuales?',
    answer:
      'Es lo que mejor hacemos. Nos integramos con ERPs, CRMs, herramientas de productividad, bases de datos... Si tiene una API o podemos acceder a los datos, podemos integrarlo.'
  }
]

const FAQ_ITEMS_EN: FAQItem[] = [
  {
    question: 'How much does an AI project cost?',
    answer:
      'Every project is unique, so costs vary. After the free Discovery Call, we provide a detailed quote with no commitment. Our projects typically start from €5,000 for simple automations up to €50,000+ for complete enterprise solutions.'
  },
  {
    question: 'How long does it take to develop a solution?',
    answer:
      'It depends on complexity. A basic chatbot can be ready in 2-3 weeks. More complex solutions with multiple integrations usually take 8-12 weeks. We always work in sprints with incremental deliveries so you see progress from day one.'
  },
  {
    question: 'Do I need technical knowledge to work with you?',
    answer:
      'Not at all. We handle all the technical aspects. You just need to explain your business and the problems you want to solve. We translate your needs into technological solutions.'
  },
  {
    question: "What if the solution doesn't work as expected?",
    answer:
      "We work with iterative methodology precisely to avoid this. We do weekly demos and adjust based on your feedback. If something doesn't work, we change it. We don't charge for changes within the agreed scope."
  },
  {
    question: 'Do you offer support after launch?',
    answer:
      'Yes, always. We include a post-launch support period in all projects. Afterwards, we offer maintenance and evolution plans to keep your solution updated and optimized.'
  },
  {
    question: 'Can you integrate AI with our current systems?',
    answer:
      "That's what we do best. We integrate with ERPs, CRMs, productivity tools, databases... If it has an API or we can access the data, we can integrate it."
  }
]

export function ProcessFAQ() {
  const locale = useLocale()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqItems = locale === 'es' ? FAQ_ITEMS_ES : FAQ_ITEMS_EN

  return (
    <section className='section-padding bg-gray-50'>
      <div className='container-custom'>
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-midnight sm:text-4xl'>
            Preguntas Frecuentes
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            Todo lo que necesitas saber sobre cómo trabajamos
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className='mx-auto mt-12 max-w-3xl space-y-4'>
            {faqItems.map((item, index) => (
              <Card key={index} className='overflow-hidden'>
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className='flex w-full items-center justify-between p-6 text-left'
                >
                  <h3 className='pr-4 font-display text-lg font-semibold text-midnight'>
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-gray-400 transition-transform',
                      openIndex === index ? 'rotate-180' : ''
                    )}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className='border-t border-gray-100 px-6 pb-6 pt-4'>
                        <p className='text-gray-600'>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
