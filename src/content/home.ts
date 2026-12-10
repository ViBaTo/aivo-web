// Home copy for the editorial redesign. Kept here (not in next-intl JSON)
// so the whole page can be read and edited in one place.
// Audience: manufacturers. Every claim here must be true today: no client
// figures, guarantees or prices until they are confirmed.

export type Lang = 'es' | 'en'

const es = {
  hero: {
    label: '(00) — IA y automatización para fabricantes',
    line1: 'Recupera las horas',
    line2: 'que tu fábrica pierde',
    accent: 'en papeleo.',
    intro:
      'Automatizamos con IA a medida el trabajo repetitivo de tu oficina técnica, tu equipo comercial y tu planta. Tu gente vuelve a lo que da dinero: fabricar y vender.',
    cta: 'Agenda tu Discovery Call',
    ctaSecondary: 'Calcula tu ahorro',
    proof: { quote: 'Nos ha facilitado muchísimo el trabajo.', by: 'Carlos Escribano — Jefe de Producción, OMIO Atelier' },
    meta: ['Valencia, ES', 'Para empresas que fabrican', 'Llamada de 30 min sin compromiso', 'Respuesta en 24h']
  },
  ticker: ['Hablemos de tu fábrica', 'Discovery Call de 30 min', 'Sin compromiso', 'Respuesta en 24h'],
  problem: {
    label: '(01) — ¿Te suena esto?',
    items: [
      {
        title: 'Tu oficina técnica copia datos a mano.',
        detail: 'Fichas, planos, albaranes, informes. Horas de gente cualificada pasando información de un sitio a otro.'
      },
      {
        title: 'Los presupuestos tardan días en salir.',
        detail: 'Mientras se prepara la oferta, el cliente ya ha recibido la de otro proveedor.'
      },
      {
        title: 'Vuelves de la feria y los contactos se enfrían.',
        detail: 'Cientos de tarjetas y nadie con tiempo para escribir a cada una esa misma semana.'
      },
      {
        title: 'Los datos están en el ERP, pero nadie los mira.',
        detail: 'Paradas, defectos y roturas de stock que se podían haber visto venir.'
      }
    ],
    closing: 'No tiene que ser así.',
    cta: 'Cuéntanos qué proceso te quita más horas'
  },
  calculator: {
    label: '(02) — Calcula tu ahorro',
    title: 'Ponle número',
    accent: 'a tus horas perdidas.',
    intro: 'Piensa en una sola tarea repetitiva: fichas, presupuestos, pedidos, informes. Mete tus datos y mira cuánto te cuesta al año.',
    fields: {
      people: 'Personas que hacen esa tarea',
      hours: 'Horas a la semana, por persona',
      cost: 'Coste por hora (€)',
      share: 'Parte que se podría automatizar'
    },
    result: {
      hours: 'horas recuperadas al año',
      money: 'de ahorro al año',
      weeks: 'semanas de trabajo de una persona'
    },
    note: 'Estimación orientativa calculada con tus datos y 46 semanas laborables al año. El ahorro real de tu caso se concreta en el diagnóstico.',
    cta: 'Quiero recuperar estas horas'
  },
  omio: {
    label: '(03) — Caso real · OMIO Atelier',
    title: 'Lo que ya ha conseguido',
    accent: 'OMIO Atelier.',
    intro: 'Estudios, presupuestos, proveedores y contactos de ferias, gestionados desde un solo sitio.',
    figures: [
      { value: 45, prefix: '', unit: '%', text: 'de ahorro en el departamento de estudios y presupuestos y en la generación de ofertas.' },
      { value: 30, prefix: '', unit: '%', text: 'menos tiempo de comunicación con proveedores.' },
      { value: 60, prefix: '', unit: '%', text: 'menos tiempo en la gestión de los contactos de ferias.' },
      { value: 700, prefix: '+', unit: '', text: 'correos personalizados enviados automáticamente.' }
    ],
    cta: 'Quiero estos resultados en mi fábrica'
  },
  sectors: {
    label: '(04) — Dónde se gana',
    title: 'Más tiempo. Más ventas.',
    titleAccent: 'Más producción.',
    items: [
      {
        name: 'Tiempo · Oficina técnica y administración',
        lead: 'Las horas de oficina vuelven a tu equipo.',
        capabilities: [
          'Fichas técnicas desde planos CAD y PDF',
          'Lectura automática de pedidos y albaranes',
          'Documentación en varios idiomas',
          'Asistente que responde sobre tu documentación',
          'Informes que se generan solos',
          'Conectado a tu ERP'
        ]
      },
      {
        name: 'Ventas · Equipo comercial',
        lead: 'Ofertas que salen el mismo día y contactos que no se enfrían.',
        capabilities: [
          'Presupuestos y ofertas automáticas',
          'Seguimiento de contactos de ferias',
          'Respuesta inmediata a solicitudes',
          'Catálogos y tarifas siempre al día',
          'Aviso de clientes que dejan de comprar'
        ]
      },
      {
        name: 'Producción · Planta y calidad',
        lead: 'Menos paradas, menos defectos y mejor planificación.',
        capabilities: [
          'Control de calidad con visión artificial',
          'Mantenimiento predictivo',
          'Planificación de la producción',
          'Previsión de demanda y stock',
          'Cuadros de mando en tiempo real'
        ]
      }
    ],
    cta: 'Dime por dónde empezar en mi fábrica'
  },
  band1: {
    title: 'Cada semana sin automatizar es',
    accent: 'una semana de horas perdidas.',
    cta: 'Agenda tu Discovery Call'
  },
  cases: {
    label: '(05) — Qué más construimos',
    note: 'Proyecto tipo',
    items: [
      {
        sector: 'Oficina técnica',
        title: 'Fichas técnicas que se hacen solas',
        problem: 'Cada ficha de producto se rehace a mano a partir de planos y PDFs.',
        points: ['Extracción de datos desde planos y PDFs', 'Fichas en varios idiomas generadas automáticamente', 'Conectado al ERP y al gestor documental']
      },
      {
        sector: 'Comercial',
        title: 'Ferias que se convierten en pedidos',
        problem: 'De cada feria vuelven cientos de contactos y muchos se quedan sin respuesta.',
        points: ['Captura de contactos con QR en el stand', 'Correo personalizado a cada visitante al acabar la feria', 'Aviso al comercial cuando alguien responde']
      },
      {
        sector: 'Comercial y oficina técnica',
        title: 'Presupuestos en horas, no en días',
        problem: 'Cada oferta a medida pasa días entre oficina técnica y comercial.',
        points: ['Lectura de la solicitud y de los planos del cliente', 'Cálculo con tus tarifas y escandallos', 'Oferta lista para revisar y enviar']
      }
    ],
    cta: 'Quiero algo así en mi fábrica'
  },
  testimonials: {
    label: '(05) — Lo que dicen',
    featured: {
      quote:
        'Nos ha facilitado muchísimo el trabajo. Estamos alucinados con cómo lo que pensamos se convierte en algo real.',
      author: 'Carlos Escribano',
      role: 'Jefe de Producción · OMIO Atelier'
    },
    items: [] as { company: string; sector: string; quote: string; author: string }[],
    cta: 'Sé el próximo caso'
  },
  process: {
    label: '(06) — Proceso',
    title: 'De la idea a producción.',
    accent: 'Sin sorpresas.',
    steps: [
      { title: 'Hablamos', when: 'Semana 1', text: 'Entendemos tu operativa y detectamos dónde la IA rinde más.', output: 'Diagnóstico + propuesta' },
      { title: 'Diseñamos', when: 'Semanas 2–3', text: 'Arquitectura, flujos y prototipos que puedes tocar.', output: 'Especificación + prototipo' },
      { title: 'Construimos', when: 'Semanas 4–8', text: 'Sprints semanales con demo. Integración con tus sistemas.', output: 'Sistema funcionando' },
      { title: 'Lanzamos', when: 'Cuando esté listo', text: 'Despliegue, formación del equipo y acompañamiento.', output: 'Adopción real' }
    ],
    cta: 'Empezar es más fácil de lo que crees'
  },
  why: {
    label: '(07) — Por qué AIVO',
    manifesto:
      'No vendemos licencias ni presentaciones. Entramos en tu proceso, construimos la pieza que falta y nos quedamos hasta que funciona.',
    principles: [
      { n: 'A', title: 'Construimos, no solo asesoramos.', text: 'Salimos de cada fase con software funcionando, no con un PDF.' },
      { n: 'B', title: 'Encima de lo que ya tienes.', text: 'ERP, CAD, Excel, correo. Nos integramos; no te obligamos a cambiar de herramientas.' },
      { n: 'C', title: 'Pequeño primero, grande después.', text: 'Un piloto acotado que demuestra retorno antes de escalar.' }
    ]
  },
  band2: {
    title: 'Treinta minutos.',
    accent: 'Sin compromiso.',
    cta: 'Reservar mi llamada'
  },
  faq: {
    label: '(08) — Preguntas',
    items: [
      { q: '¿Cuánto cuesta un proyecto?', a: 'Depende del alcance. Tras la Discovery Call y el diagnóstico te damos una propuesta cerrada, con precio y plazos, antes de empezar a construir.' },
      { q: '¿Cuánto se tarda?', a: 'Un piloto típico está en producción en unas ocho semanas. Empezamos por un proceso acotado y escalamos cuando hay resultados.' },
      { q: '¿Necesito un equipo técnico propio?', a: 'No. Nos encargamos del diseño, desarrollo, despliegue y mantenimiento. Solo necesitamos a las personas que conocen el proceso.' },
      { q: '¿Qué pasa con mis datos?', a: 'Trabajamos bajo acuerdo de confidencialidad y decidimos contigo dónde se alojan los datos y quién accede a ellos.' },
      { q: '¿Funciona con mi ERP y mis herramientas?', a: 'Sí. Nuestro trabajo es integrarnos con lo que ya usas: ERP, CAD, hojas de cálculo, correo o bases de datos.' }
    ],
    cta: '¿Otra pregunta? Escríbenos'
  },
  final: {
    label: '(09) — Siguiente paso',
    title: 'Hablemos de',
    accent: 'tu fábrica.',
    text: 'Cuéntanos qué proceso te quita más horas. En 30 minutos te decimos si la IA puede resolverlo y cómo.',
    cta: 'Agenda tu Discovery Call',
    secondary: 'O escríbenos a',
    trust: ['30 min', 'Sin compromiso', 'Respuesta en 24h']
  },
  contact: {
    label: '(→) — Contacto',
    title: 'Cuéntanos',
    accent: 'tu proceso.',
    text: 'Cuatro datos y te llamamos en menos de 24 horas para una primera conversación de 30 minutos, sin compromiso.',
    fields: {
      name: 'Nombre',
      company: 'Empresa',
      contact: 'Correo o teléfono',
      challenge: '¿Qué proceso te quita más horas?',
      challengeHint: 'Opcional. Dos líneas bastan.'
    },
    consent: 'He leído y acepto la',
    consentLink: 'política de privacidad',
    submit: 'Enviar y que me llamen',
    sending: 'Enviando…',
    success: 'Recibido. Te contactamos en menos de 24 horas.',
    error: 'No hemos podido enviarlo. Escríbenos directamente a',
    invalid: 'Revisa los campos marcados.',
    estimate: 'Incluiremos tu cálculo:',
    direct: 'O directamente',
    calendar: 'Reservar en el calendario'
  }
}

const en: typeof es = {
  hero: {
    label: '(00) — AI & automation for manufacturers',
    line1: 'Win back the hours',
    line2: 'your factory loses',
    accent: 'to paperwork.',
    intro:
      'We automate the repetitive work of your engineering office, sales team and plant with made-to-measure AI. Your people go back to what makes money: making and selling.',
    cta: 'Book your Discovery Call',
    ctaSecondary: 'Calculate your savings',
    proof: { quote: 'It has made our work so much easier.', by: 'Carlos Escribano — Head of Production, OMIO Atelier' },
    meta: ['Valencia, ES', 'For companies that manufacture', '30-min call, no commitment', 'Reply within 24h']
  },
  ticker: ["Let's talk about your factory", '30-min Discovery Call', 'No commitment', 'Reply within 24h'],
  problem: {
    label: '(01) — Sound familiar?',
    items: [
      { title: 'Your engineering office copies data by hand.', detail: 'Spec sheets, drawings, delivery notes, reports. Skilled people moving information from one place to another.' },
      { title: 'Quotes take days to go out.', detail: 'While the offer is being prepared, the customer already has one from another supplier.' },
      { title: 'You come back from the trade fair and leads go cold.', detail: 'Hundreds of cards and nobody with time to write to each one that same week.' },
      { title: 'The data is in the ERP. Nobody looks at it.', detail: 'Stoppages, defects and stock-outs that could have been seen coming.' }
    ],
    closing: "It doesn't have to be this way.",
    cta: 'Tell us which process eats most of your hours'
  },
  calculator: {
    label: '(02) — Calculate your savings',
    title: 'Put a number',
    accent: 'on your lost hours.',
    intro: 'Think of one repetitive task: spec sheets, quotes, orders, reports. Enter your numbers and see what it costs you per year.',
    fields: {
      people: 'People doing that task',
      hours: 'Hours per week, per person',
      cost: 'Cost per hour (€)',
      share: 'Share that could be automated'
    },
    result: {
      hours: 'hours recovered per year',
      money: 'saved per year',
      weeks: "weeks of one person's work"
    },
    note: 'Indicative estimate from your own numbers and 46 working weeks per year. The real saving for your case is defined in the diagnosis.',
    cta: 'I want these hours back'
  },
  omio: {
    label: '(03) — Real case · OMIO Atelier',
    title: 'What it has already done for',
    accent: 'OMIO Atelier.',
    intro: 'Studies, quotes, suppliers and trade-fair leads, managed from one place.',
    figures: [
      { value: 45, prefix: '', unit: '%', text: 'saved in the studies and quotes department and in generating offers.' },
      { value: 30, prefix: '', unit: '%', text: 'less time communicating with suppliers.' },
      { value: 60, prefix: '', unit: '%', text: 'less time managing trade-fair leads.' },
      { value: 700, prefix: '+', unit: '', text: 'personalised emails sent automatically.' }
    ],
    cta: 'I want these results in my factory'
  },
  sectors: {
    label: '(04) — Where you gain',
    title: 'More time. More sales.',
    titleAccent: 'More output.',
    items: [
      { name: 'Time · Engineering office and admin', lead: 'Office hours go back to your team.', capabilities: ['Spec sheets from CAD drawings and PDFs', 'Automatic reading of orders and delivery notes', 'Documentation in several languages', 'Assistant that answers from your documentation', 'Reports that write themselves', 'Connected to your ERP'] },
      { name: 'Sales · Commercial team', lead: 'Offers out the same day and leads that never go cold.', capabilities: ['Automatic quotes and offers', 'Trade-fair lead follow-up', 'Instant reply to enquiries', 'Catalogues and price lists always up to date', 'Alerts on customers who stop buying'] },
      { name: 'Output · Plant and quality', lead: 'Fewer stoppages, fewer defects, better planning.', capabilities: ['Computer-vision quality control', 'Predictive maintenance', 'Production planning', 'Demand and stock forecasting', 'Real-time dashboards'] }
    ],
    cta: 'Tell me where to start in my factory'
  },
  band1: { title: 'Every week without automation is', accent: 'a week of lost hours.', cta: 'Book your Discovery Call' },
  cases: {
    label: '(05) — What else we build',
    note: 'Typical project',
    items: [
      { sector: 'Engineering office', title: 'Spec sheets that write themselves', problem: 'Every product sheet is rebuilt by hand from drawings and PDFs.', points: ['Data extracted from drawings and PDFs', 'Sheets in several languages generated automatically', 'Connected to ERP and DMS'] },
      { sector: 'Sales', title: 'Trade fairs that turn into orders', problem: 'Hundreds of contacts come back from each fair and many never get a reply.', points: ['Contact capture by QR at the stand', 'Personalised email to each visitor when the fair ends', 'Alert to the sales rep when someone replies'] },
      { sector: 'Sales and engineering', title: 'Quotes in hours, not days', problem: 'Every custom offer spends days between engineering and sales.', points: ["Reads the request and the customer's drawings", 'Calculates with your rates and costings', 'Offer ready to review and send'] }
    ],
    cta: 'I want this in my factory'
  },
  testimonials: {
    label: '(05) — What they say',
    featured: {
      quote:
        "It has made our work so much easier. We're amazed at how what we imagine turns into something real.",
      author: 'Carlos Escribano',
      role: 'Head of Production · OMIO Atelier'
    },
    items: [],
    cta: 'Be the next case'
  },
  process: {
    label: '(06) — Process',
    title: 'From idea to production.',
    accent: 'No surprises.',
    steps: [
      { title: 'We talk', when: 'Week 1', text: 'We learn your operation and find where AI pays off most.', output: 'Diagnosis + proposal' },
      { title: 'We design', when: 'Weeks 2–3', text: 'Architecture, flows and prototypes you can touch.', output: 'Spec + prototype' },
      { title: 'We build', when: 'Weeks 4–8', text: 'Weekly sprints with demos. Integration with your systems.', output: 'Working system' },
      { title: 'We launch', when: 'When ready', text: 'Deployment, team training and support.', output: 'Real adoption' }
    ],
    cta: 'Getting started is easier than you think'
  },
  why: {
    label: '(07) — Why AIVO',
    manifesto:
      "We don't sell licences or slide decks. We step into your process, build the missing piece and stay until it works.",
    principles: [
      { n: 'A', title: 'We build, not just advise.', text: 'Every phase ends with working software, not a PDF.' },
      { n: 'B', title: 'On top of what you have.', text: "ERP, CAD, spreadsheets, email. We integrate; you don't switch tools." },
      { n: 'C', title: 'Small first, big later.', text: 'A focused pilot that proves its return before scaling.' }
    ]
  },
  band2: { title: 'Thirty minutes.', accent: 'No commitment.', cta: 'Book my call' },
  faq: {
    label: '(08) — Questions',
    items: [
      { q: 'How much does a project cost?', a: 'It depends on scope. After the Discovery Call and diagnosis you get a fixed proposal, with price and timeline, before we build anything.' },
      { q: 'How long does it take?', a: 'A typical pilot is in production in about eight weeks. We start with one focused process and scale once there are results.' },
      { q: 'Do I need my own tech team?', a: 'No. We handle design, development, deployment and maintenance. We only need the people who know the process.' },
      { q: 'What about my data?', a: 'We work under NDA and decide with you where data is hosted and who can access it.' },
      { q: 'Does it work with my ERP and tools?', a: 'Yes. Our job is to integrate with what you already use: ERP, CAD, spreadsheets, email or databases.' }
    ],
    cta: 'Another question? Write to us'
  },
  final: {
    label: '(09) — Next step',
    title: "Let's talk about",
    accent: 'your factory.',
    text: 'Tell us which process eats most of your hours. In 30 minutes we tell you whether AI can solve it, and how.',
    cta: 'Book your Discovery Call',
    secondary: 'Or write to',
    trust: ['30 min', 'No commitment', 'Reply within 24h']
  },
  contact: {
    label: '(→) — Contact',
    title: 'Tell us about',
    accent: 'your process.',
    text: 'Four fields and we call you within 24 hours for a first 30-minute conversation, no commitment.',
    fields: {
      name: 'Name',
      company: 'Company',
      contact: 'Email or phone',
      challenge: 'Which process eats most of your hours?',
      challengeHint: 'Optional. Two lines are enough.'
    },
    consent: 'I have read and accept the',
    consentLink: 'privacy policy',
    submit: 'Send and call me',
    sending: 'Sending…',
    success: 'Received. We will contact you within 24 hours.',
    error: "We couldn't send it. Write to us directly at",
    invalid: 'Check the highlighted fields.',
    estimate: 'We will include your estimate:',
    direct: 'Or directly',
    calendar: 'Book in the calendar'
  }
}

export const HOME = { es, en }
export type HomeContent = typeof es
