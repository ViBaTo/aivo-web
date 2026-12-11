import type { Lang } from './home'

/**
 * Pages built to answer one concrete search (and the question someone would
 * ask ChatGPT). Only confirmed facts: OMIO figures are authorised by OMIO.
 * Do not add invented figures, clients, timelines or prices.
 */
export interface Landing {
  path: string
  meta: { title: string; description: string }
  hero: { label: string; right: string; line1: string; accent: string; intro: string; cta: string; secondary: string }
  /** Direct answer in the first screen: what search engines and AI assistants quote */
  summary: { label: string; text: string; facts: { k: string; v: string }[] }
  sections: { label: string; title: string; accent: string; items: { title: string; text: string }[] }[]
  faq: { label: string; items: { q: string; a: string }[]; cta: string }
}

const omioEs: Landing = {
  path: '/casos/omio-atelier',
  meta: {
    title: 'Caso OMIO Atelier: IA a medida en un fabricante',
    description:
      'Cómo OMIO Atelier ahorró un 45 % de tiempo en presupuestos y ofertas, un 30 % con proveedores y un 60 % en gestión comercial con IA y automatización a medida.'
  },
  hero: {
    label: '(02) — Caso real',
    right: 'OMIO Atelier · Comunidad Valenciana',
    line1: 'OMIO Atelier:',
    accent: 'menos papeleo, más fábrica.',
    intro: 'Presupuestos, proveedores y gestión comercial automatizados con IA a medida, desde un solo sitio.',
    cta: 'Quiero estos resultados',
    secondary: 'Calcula tu ahorro'
  },
  summary: {
    label: '(01) — En resumen',
    text: 'OMIO Atelier trabajó con AIVO by VIBATO para automatizar con inteligencia artificial las tareas repetitivas de su oficina técnica y su área comercial. Hoy dedica un 45 % menos de tiempo a estudios, presupuestos y ofertas, un 30 % menos a la comunicación con proveedores y un 60 % menos a la gestión comercial, y ha enviado más de 700 correos personalizados de forma automática.',
    facts: [
      { k: 'Cliente', v: 'OMIO Atelier' },
      { k: 'Qué se automatizó', v: 'Presupuestos y ofertas, proveedores, gestión comercial' },
      { k: 'Resultado principal', v: '−45 % de tiempo en presupuestos y ofertas' },
      { k: 'Hecho por', v: 'AIVO by VIBATO, Valencia' }
    ]
  },
  sections: [
    {
      label: '(03) — Qué se automatizó',
      title: 'Cuatro frentes,',
      accent: 'un solo sistema.',
      items: [
        {
          title: 'Estudios, presupuestos y ofertas',
          text: 'La preparación de estudios y presupuestos y la generación de ofertas se apoya ahora en un sistema que hace el trabajo repetitivo. Resultado: un 45 % de ahorro de tiempo en ese departamento.'
        },
        {
          title: 'Comunicación con proveedores',
          text: 'Menos idas y venidas para pedir, confirmar y seguir lo que se encarga a proveedores. Resultado: un 30 % menos de tiempo dedicado a esa comunicación.'
        },
        {
          title: 'Gestión comercial',
          text: 'Seguimiento de contactos y envío automático de correos personalizados. Resultado: un 60 % menos de tiempo en la gestión comercial y más de 700 correos personalizados enviados solos.'
        },
        {
          title: 'Todo centralizado',
          text: 'La información de los tres frentes vive en un solo sitio, en lugar de repartida entre correos, hojas de cálculo y carpetas.'
        }
      ]
    }
  ],
  faq: {
    label: '(04) — Preguntas',
    items: [
      {
        q: '¿Qué ha conseguido OMIO Atelier con IA?',
        a: 'Un 45 % de ahorro de tiempo en estudios, presupuestos y ofertas, un 30 % menos de tiempo de comunicación con proveedores, un 60 % menos de tiempo en gestión comercial y más de 700 correos personalizados enviados automáticamente.'
      },
      {
        q: '¿Quién hizo el proyecto de OMIO Atelier?',
        a: 'AIVO by VIBATO, la rama de proyectos de IA a medida de VIBATO, con sede en Valencia.'
      },
      {
        q: '¿Se puede hacer algo parecido en mi empresa?',
        a: 'Si tu equipo pierde horas en presupuestos, ofertas, proveedores o seguimiento comercial, probablemente sí. En una llamada de 30 minutos te decimos si la IA puede resolverlo en tu caso y cómo.'
      }
    ],
    cta: '¿Otra pregunta? Escríbenos'
  }
}

const omioEn: Landing = {
  path: '/casos/omio-atelier',
  meta: {
    title: 'OMIO Atelier case: made-to-measure AI at a manufacturer',
    description:
      'How OMIO Atelier saved 45% of the time spent on quotes and offers, 30% with suppliers and 60% on sales follow-up with made-to-measure AI and automation.'
  },
  hero: {
    label: '(02) — Real case',
    right: 'OMIO Atelier · Valencia region',
    line1: 'OMIO Atelier:',
    accent: 'less paperwork, more factory.',
    intro: 'Quotes, suppliers and sales follow-up automated with made-to-measure AI, from one place.',
    cta: 'I want these results',
    secondary: 'Estimate your savings'
  },
  summary: {
    label: '(01) — In short',
    text: 'OMIO Atelier worked with AIVO by VIBATO to automate the repetitive work of its technical office and sales team with artificial intelligence. It now spends 45% less time on studies, quotes and offers, 30% less on supplier communication and 60% less on sales follow-up, and has sent more than 700 personalised emails automatically.',
    facts: [
      { k: 'Client', v: 'OMIO Atelier' },
      { k: 'What was automated', v: 'Quotes and offers, suppliers, sales follow-up' },
      { k: 'Main result', v: '−45% time on quotes and offers' },
      { k: 'Built by', v: 'AIVO by VIBATO, Valencia (Spain)' }
    ]
  },
  sections: [
    {
      label: '(03) — What was automated',
      title: 'Four fronts,',
      accent: 'one system.',
      items: [
        { title: 'Studies, quotes and offers', text: 'Preparing studies and quotes and generating offers now relies on a system that does the repetitive work. Result: 45% time saved in that department.' },
        { title: 'Supplier communication', text: 'Less back and forth to order, confirm and follow up with suppliers. Result: 30% less time spent on it.' },
        { title: 'Sales follow-up', text: 'Contact follow-up and automatic personalised emails. Result: 60% less time on sales follow-up and more than 700 personalised emails sent automatically.' },
        { title: 'Everything in one place', text: 'Information from the three fronts lives in one place instead of spread across email, spreadsheets and folders.' }
      ]
    }
  ],
  faq: {
    label: '(04) — Questions',
    items: [
      { q: 'What has OMIO Atelier achieved with AI?', a: '45% time saved on studies, quotes and offers, 30% less time on supplier communication, 60% less time on sales follow-up and more than 700 personalised emails sent automatically.' },
      { q: 'Who built the OMIO Atelier project?', a: 'AIVO by VIBATO, the made-to-measure AI arm of VIBATO, based in Valencia, Spain.' },
      { q: 'Can something similar be done in my company?', a: 'If your team loses hours on quotes, offers, suppliers or sales follow-up, probably yes. In a 30-minute call we tell you whether AI can solve it in your case and how.' }
    ],
    cta: 'Another question? Write to us'
  }
}

const quotesEs: Landing = {
  path: '/automatizar-presupuestos-con-ia',
  meta: {
    title: 'Automatizar presupuestos con IA para fabricantes',
    description:
      'Automatiza presupuestos y ofertas con IA a medida: lee la solicitud, calcula con tus tarifas y prepara la oferta para revisar. Caso real: −45 % de tiempo en OMIO Atelier.'
  },
  hero: {
    label: '(01) — Presupuestos con IA',
    right: 'Oficina técnica / Comercial',
    line1: 'Presupuestos en horas,',
    accent: 'no en días.',
    intro: 'Automatizamos con IA la parte repetitiva de tus presupuestos y ofertas, encima del ERP, el CAD y los Excel que ya usas.',
    cta: 'Agenda tu Discovery Call',
    secondary: 'Calcula tu ahorro'
  },
  summary: {
    label: '(02) — En resumen',
    text: 'Automatizar presupuestos con IA en una empresa fabricante consiste en que un sistema lea cada solicitud (correo, PDF o planos), saque las medidas y referencias, calcule con tus tarifas y escandallos y prepare la oferta en tu formato, lista para que una persona la revise y la envíe. AIVO by VIBATO lo construye a medida en Valencia; en OMIO Atelier redujo un 45 % el tiempo dedicado a estudios, presupuestos y ofertas.',
    facts: [
      { k: 'Para quién', v: 'Fabricantes con presupuestos a medida' },
      { k: 'Qué cambia', v: 'La IA prepara, tu equipo revisa y envía' },
      { k: 'Con qué', v: 'Tu ERP, CAD, Excel, correo y PDF' },
      { k: 'Caso real', v: 'OMIO Atelier: −45 % de tiempo' }
    ]
  },
  sections: [
    {
      label: '(03) — Qué se automatiza',
      title: 'Lo que hoy hace tu equipo',
      accent: 'a mano, una y otra vez.',
      items: [
        { title: 'Leer la solicitud', text: 'Correos, PDF, hojas de pedido y planos: el sistema extrae cliente, medidas, materiales, acabados y cantidades, y avisa si falta algo.' },
        { title: 'Calcular con tus datos', text: 'Aplica tus tarifas, escandallos y reglas de precio desde el ERP o las hojas de cálculo donde ya están, sin que tengas que pasarlos a otro programa.' },
        { title: 'Preparar la oferta', text: 'Genera el presupuesto en tu plantilla y con tu tono, con las condiciones de siempre, para que una persona lo revise en minutos.' },
        { title: 'Seguir la oferta', text: 'Registra cada presupuesto enviado y recuerda o automatiza el seguimiento para que ninguna oferta se enfríe.' }
      ]
    },
    {
      label: '(04) — Por qué a medida',
      title: 'Un programa genérico',
      accent: 'no conoce tu fábrica.',
      items: [
        { title: 'Tus reglas, no las de otro', text: 'Cada fabricante calcula distinto. Construimos sobre tu forma de presupuestar, no te obligamos a cambiarla.' },
        { title: 'Sin cambiar de herramientas', text: 'Nos conectamos a lo que ya usas. Si los datos existen en algún sitio, se pueden leer y aprovechar.' },
        { title: 'Siempre con revisión humana', text: 'La IA prepara y propone; la decisión final sobre precio y condiciones es de tu equipo.' },
        { title: 'Empezar pequeño', text: 'Un piloto acotado, con precio y plazos cerrados, que suele estar en producción en unas ocho semanas.' }
      ]
    }
  ],
  faq: {
    label: '(05) — Preguntas',
    items: [
      { q: '¿Se pueden automatizar los presupuestos con inteligencia artificial?', a: 'Sí, la parte repetitiva: leer la solicitud, extraer los datos, calcular con tus tarifas y preparar la oferta. La revisión y la decisión final siguen siendo de tu equipo.' },
      { q: '¿Cuánto tiempo se ahorra?', a: 'Depende del proceso. En OMIO Atelier el ahorro fue del 45 % del tiempo dedicado a estudios, presupuestos y ofertas. En la Discovery Call estimamos el de tu caso.' },
      { q: '¿Funciona con mi ERP y mis Excel?', a: 'Sí. Trabajamos encima de lo que ya usas: ERP, CAD, hojas de cálculo, correo, PDF o bases de datos.' },
      { q: '¿Cuánto cuesta?', a: 'Depende del alcance. Tras la Discovery Call y el diagnóstico te damos una propuesta cerrada, con precio y plazos, antes de empezar.' },
      { q: '¿Quién lo hace?', a: 'AIVO by VIBATO, una empresa de Valencia que construye IA y automatización a medida para fabricantes.' }
    ],
    cta: '¿Otra pregunta? Escríbenos'
  }
}

const quotesEn: Landing = {
  path: '/automatizar-presupuestos-con-ia',
  meta: {
    title: 'Automate quotes with AI for manufacturers',
    description:
      'Automate quotes and offers with made-to-measure AI: read the request, price it with your rates and prepare the offer for review. Real case: −45% time at OMIO Atelier.'
  },
  hero: {
    label: '(01) — Quotes with AI',
    right: 'Technical office / Sales',
    line1: 'Quotes in hours,',
    accent: 'not days.',
    intro: 'We automate the repetitive part of your quotes and offers with AI, on top of the ERP, CAD and spreadsheets you already use.',
    cta: 'Book your Discovery Call',
    secondary: 'Estimate your savings'
  },
  summary: {
    label: '(02) — In short',
    text: 'Automating quotes with AI at a manufacturer means a system reads each request (email, PDF or drawings), extracts sizes and references, prices it with your rates and cost sheets, and prepares the offer in your format, ready for a person to review and send. AIVO by VIBATO builds it made-to-measure in Valencia, Spain; at OMIO Atelier it cut the time spent on studies, quotes and offers by 45%.',
    facts: [
      { k: 'For', v: 'Manufacturers with custom quotes' },
      { k: 'What changes', v: 'AI prepares, your team reviews and sends' },
      { k: 'With', v: 'Your ERP, CAD, spreadsheets, email and PDF' },
      { k: 'Real case', v: 'OMIO Atelier: −45% time' }
    ]
  },
  sections: [
    {
      label: '(03) — What gets automated',
      title: 'What your team does',
      accent: 'by hand, again and again.',
      items: [
        { title: 'Read the request', text: 'Emails, PDFs, order sheets and drawings: the system extracts client, sizes, materials, finishes and quantities, and flags anything missing.' },
        { title: 'Price it with your data', text: 'It applies your rates, cost sheets and pricing rules from the ERP or spreadsheets where they already live.' },
        { title: 'Prepare the offer', text: 'It generates the quote in your template and tone, with your usual terms, for a person to review in minutes.' },
        { title: 'Follow it up', text: 'It logs every quote sent and reminds or automates the follow-up so no offer goes cold.' }
      ]
    },
    {
      label: '(04) — Why made-to-measure',
      title: 'Generic software',
      accent: 'doesn’t know your factory.',
      items: [
        { title: 'Your rules', text: 'Every manufacturer prices differently. We build on how you quote, we don’t make you change it.' },
        { title: 'No new tools', text: 'We connect to what you already use. If the data exists somewhere, it can be read and used.' },
        { title: 'Always human-reviewed', text: 'AI prepares and proposes; the final call on price and terms stays with your team.' },
        { title: 'Start small', text: 'A focused pilot with a fixed price and timeline, usually in production in about eight weeks.' }
      ]
    }
  ],
  faq: {
    label: '(05) — Questions',
    items: [
      { q: 'Can quotes be automated with artificial intelligence?', a: 'Yes, the repetitive part: reading the request, extracting the data, pricing it with your rates and preparing the offer. Review and the final decision stay with your team.' },
      { q: 'How much time does it save?', a: 'It depends on the process. At OMIO Atelier it saved 45% of the time spent on studies, quotes and offers. In the Discovery Call we estimate yours.' },
      { q: 'Does it work with my ERP and spreadsheets?', a: 'Yes. We work on top of what you already use: ERP, CAD, spreadsheets, email, PDF or databases.' },
      { q: 'How much does it cost?', a: 'It depends on scope. After the Discovery Call and diagnosis we give you a closed proposal, with price and timeline, before building.' },
      { q: 'Who builds it?', a: 'AIVO by VIBATO, a Valencia (Spain) company that builds made-to-measure AI and automation for manufacturers.' }
    ],
    cta: 'Another question? Write to us'
  }
}

export const LANDINGS = {
  omio: { es: omioEs, en: omioEn },
  quotes: { es: quotesEs, en: quotesEn }
} satisfies Record<string, Record<Lang, Landing>>
