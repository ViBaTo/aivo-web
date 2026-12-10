// Home copy for the editorial redesign. Kept here (not in next-intl JSON)
// so the whole page can be read and edited in one place.

export type Lang = 'es' | 'en'

const es = {
  hero: {
    label: '(00) — Estudio de IA y automatización',
    line1: 'Inteligencia',
    line2: 'artificial',
    accent: 'a medida',
    line3: 'para la industria',
    line4: 'que fabrica.',
    intro:
      'Diseñamos y construimos sistemas de IA que entran en tu planta, no en una presentación. Desde Valencia, para empresas que fabrican.',
    cta: 'Agenda tu Discovery Call',
    ctaSecondary: 'Ver qué construimos',
    meta: ['Valencia, ES', '39.47°N 0.37°W', 'Respuesta en 24h', 'Plazas abiertas Q1 2027']
  },
  ticker: ['Hablemos de tu planta', 'Discovery Call de 30 min', 'Sin compromiso', 'Respuesta en 24h'],
  problem: {
    label: '(01) — ¿Te suena esto?',
    items: [
      {
        title: 'Tu equipo se ahoga en tareas repetitivas.',
        detail: 'Fichas, presupuestos, albaranes, informes. Horas de gente cualificada copiando datos.'
      },
      {
        title: 'Los datos están ahí, pero nadie los usa.',
        detail: 'ERP, Excel, planos, PDFs. Información valiosa que nadie tiene tiempo de cruzar.'
      },
      {
        title: 'La competencia ya ha empezado.',
        detail: 'Cada trimestre que pasa, ponerse al día cuesta más y el margen se estrecha.'
      },
      {
        title: 'Sabes que tienes que cambiar. No sabes por dónde.',
        detail: 'Demasiado ruido, demasiadas herramientas, ninguna pensada para tu proceso.'
      }
    ],
    closing: 'No tiene que ser así.',
    cta: 'Cuéntanos qué proceso te quita más horas'
  },
  sectors: {
    label: '(02) — Soluciones por sector',
    title: 'Conocemos',
    titleAccent: 'tu suelo de fábrica.',
    items: [
      {
        name: 'Industria y manufactura',
        lead: 'Menos errores, menos paradas, menos horas de oficina técnica.',
        capabilities: [
          'Fichas técnicas desde planos CAD y PDF',
          'Control de calidad con visión artificial',
          'Mantenimiento predictivo',
          'Presupuestos y ofertas automáticas',
          'Asistentes sobre tu documentación interna',
          'Integración con ERP y MES'
        ]
      },
      {
        name: 'Logística y distribución',
        lead: 'Rutas, stock y demanda gobernados con datos, no con intuición.',
        capabilities: [
          'Optimización de rutas en tiempo real',
          'Predicción de demanda',
          'Gestión inteligente de inventario',
          'Lectura automática de albaranes',
          'Cuadros de mando end-to-end'
        ]
      },
      {
        name: 'Arquitectura y diseño',
        lead: 'Memorias, pliegos y seguimiento de obra sin semanas de papeleo.',
        capabilities: [
          'Memorias técnicas y pliegos automáticos',
          'Seguimiento inteligente de obra',
          'Clasificación automática de planos',
          'Verificación normativa asistida'
        ]
      }
    ],
    cta: 'Hablemos de tu sector'
  },
  band1: {
    title: 'Cada semana sin automatizar es',
    accent: 'una semana de horas perdidas.',
    cta: 'Agenda tu Discovery Call'
  },
  why: {
    label: '(03) — Por qué AIVO',
    manifesto:
      'No vendemos licencias ni hacemos presentaciones bonitas. Entramos en tu proceso, entendemos cómo trabaja tu gente y construimos la pieza de IA que falta. Luego la ponemos en producción y nos quedamos hasta que funciona.',
    principles: [
      { n: 'A', title: 'Construimos, no solo asesoramos.', text: 'Salimos de cada fase con software funcionando, no con un PDF.' },
      { n: 'B', title: 'Encima de lo que ya tienes.', text: 'ERP, CAD, Excel, correo. Nos integramos; no te obligamos a cambiar de herramientas.' },
      { n: 'C', title: 'Pequeño primero, grande después.', text: 'Un piloto acotado que demuestra retorno antes de escalar.' }
    ]
  },
  cases: {
    label: '(04) — Lo que construimos',
    note: 'Proyecto tipo',
    items: [
      {
        sector: 'Industria',
        title: 'Documentación técnica con IA',
        problem: 'La oficina técnica rehace a mano cada ficha de producto a partir de planos y PDFs.',
        points: ['Extracción de datos desde planos y PDFs', 'Fichas multiidioma generadas automáticamente', 'Conectado al ERP y al gestor documental']
      },
      {
        sector: 'Logística',
        title: 'Rutas y almacén que se planifican solos',
        problem: 'La planificación diaria depende de una persona y de una hoja de cálculo.',
        points: ['Rutas optimizadas en tiempo real', 'Previsión de demanda para el stock', 'Visibilidad de toda la cadena']
      },
      {
        sector: 'Arquitectura',
        title: 'Proyectos sin papeleo',
        problem: 'Memorias, pliegos y seguimiento de hitos se comen semanas de cada proyecto.',
        points: ['Memorias y pliegos generados', 'Alertas de hitos y desviaciones', 'Planos clasificados automáticamente']
      }
    ],
    cta: 'Quiero algo así para mi empresa'
  },
  testimonials: {
    label: '(05) — Lo que dicen',
    featured: {
      quote: '[Testimonio pendiente] Cita real de un cliente, una o dos frases, con un resultado concreto.',
      author: '[Nombre Apellido]',
      role: '[Cargo, Empresa — Sector]'
    },
    items: [
      { company: '[Empresa]', sector: '[Sector]', quote: '[Testimonio pendiente] Lo que cambió en su día a día después del proyecto.', author: '[Nombre, cargo]' },
      { company: '[Empresa]', sector: '[Sector]', quote: '[Testimonio pendiente] Por qué eligieron trabajar con AIVO.', author: '[Nombre, cargo]' },
      { company: '[Empresa]', sector: '[Sector]', quote: '[Testimonio pendiente] Un dato: horas ahorradas, errores evitados, plazo.', author: '[Nombre, cargo]' }
    ],
    cta: 'Sé el próximo caso'
  },
  figures: {
    label: '(06) — El método en cifras',
    items: [
      { value: '30', unit: 'min', text: 'para saber si tu caso tiene sentido. La Discovery Call.' },
      { value: '1', unit: 'sem', text: 'para el diagnóstico de tus procesos y la propuesta.' },
      { value: '8', unit: 'sem', text: 'de la primera reunión a un sistema funcionando.' },
      { value: '24', unit: 'h', text: 'como máximo para responderte.' }
    ]
  },
  process: {
    label: '(07) — Proceso',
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
    accent: 'tu planta.',
    text: 'Cuéntanos qué proceso te quita más horas. En 30 minutos te decimos si la IA puede resolverlo y cómo.',
    cta: 'Agenda tu Discovery Call',
    secondary: 'O escríbenos a',
    trust: ['30 min', 'Sin compromiso', 'Respuesta en 24h']
  }
}

const en: typeof es = {
  hero: {
    label: '(00) — AI & automation studio',
    line1: 'Artificial',
    line2: 'intelligence',
    accent: 'made to measure',
    line3: 'for the industry',
    line4: 'that makes things.',
    intro:
      'We design and build AI systems that go into your plant, not into a slide deck. From Valencia, for companies that manufacture.',
    cta: 'Book your Discovery Call',
    ctaSecondary: 'See what we build',
    meta: ['Valencia, ES', '39.47°N 0.37°W', 'Reply within 24h', 'Open slots Q1 2027']
  },
  ticker: ["Let's talk about your plant", '30-min Discovery Call', 'No commitment', 'Reply within 24h'],
  problem: {
    label: '(01) — Sound familiar?',
    items: [
      { title: 'Your team is drowning in repetitive work.', detail: 'Spec sheets, quotes, delivery notes, reports. Skilled people copying data.' },
      { title: 'The data is there. Nobody uses it.', detail: 'ERP, spreadsheets, drawings, PDFs. Valuable information nobody has time to cross.' },
      { title: 'Your competitors have already started.', detail: 'Every quarter that passes makes catching up more expensive.' },
      { title: 'You know you need to change. Not where to start.', detail: 'Too much noise, too many tools, none built for your process.' }
    ],
    closing: "It doesn't have to be this way.",
    cta: 'Tell us which process eats most of your hours'
  },
  sectors: {
    label: '(02) — Solutions by sector',
    title: 'We know',
    titleAccent: 'your shop floor.',
    items: [
      { name: 'Industry & manufacturing', lead: 'Fewer errors, fewer stoppages, fewer engineering-office hours.', capabilities: ['Spec sheets from CAD drawings and PDFs', 'Computer-vision quality control', 'Predictive maintenance', 'Automatic quotes', 'Assistants over your internal docs', 'ERP and MES integration'] },
      { name: 'Logistics & distribution', lead: 'Routes, stock and demand run on data, not gut feeling.', capabilities: ['Real-time route optimisation', 'Demand forecasting', 'Smart inventory', 'Automatic delivery-note reading', 'End-to-end dashboards'] },
      { name: 'Architecture & design', lead: 'Reports, specs and site tracking without weeks of paperwork.', capabilities: ['Automatic technical reports and specs', 'Smart site tracking', 'Automatic drawing classification', 'Assisted compliance checks'] }
    ],
    cta: "Let's talk about your sector"
  },
  band1: { title: 'Every week without automation is', accent: 'a week of lost hours.', cta: 'Book your Discovery Call' },
  why: {
    label: '(03) — Why AIVO',
    manifesto:
      "We don't sell licences or make pretty decks. We step into your process, understand how your people work and build the missing AI piece. Then we put it into production and stay until it works.",
    principles: [
      { n: 'A', title: 'We build, not just advise.', text: 'Every phase ends with working software, not a PDF.' },
      { n: 'B', title: 'On top of what you have.', text: "ERP, CAD, spreadsheets, email. We integrate; you don't switch tools." },
      { n: 'C', title: 'Small first, big later.', text: 'A focused pilot that proves its return before scaling.' }
    ]
  },
  cases: {
    label: '(04) — What we build',
    note: 'Typical project',
    items: [
      { sector: 'Industry', title: 'AI technical documentation', problem: 'Engineering rewrites every spec sheet by hand from drawings and PDFs.', points: ['Data extracted from drawings and PDFs', 'Multilingual sheets generated automatically', 'Connected to ERP and DMS'] },
      { sector: 'Logistics', title: 'Routes and warehouse that plan themselves', problem: 'Daily planning depends on one person and one spreadsheet.', points: ['Real-time route optimisation', 'Demand forecast for stock', 'Full supply-chain visibility'] },
      { sector: 'Architecture', title: 'Projects without paperwork', problem: 'Reports, specs and milestone tracking eat weeks of every project.', points: ['Generated reports and specs', 'Milestone and deviation alerts', 'Drawings classified automatically'] }
    ],
    cta: 'I want this for my company'
  },
  testimonials: {
    label: '(05) — What they say',
    featured: { quote: '[Pending testimonial] A real client quote, one or two sentences, with a concrete result.', author: '[First Last]', role: '[Role, Company — Sector]' },
    items: [
      { company: '[Company]', sector: '[Sector]', quote: '[Pending testimonial] What changed day to day after the project.', author: '[Name, role]' },
      { company: '[Company]', sector: '[Sector]', quote: '[Pending testimonial] Why they chose AIVO.', author: '[Name, role]' },
      { company: '[Company]', sector: '[Sector]', quote: '[Pending testimonial] One number: hours saved, errors avoided, lead time.', author: '[Name, role]' }
    ],
    cta: 'Be the next case'
  },
  figures: {
    label: '(06) — The method in numbers',
    items: [
      { value: '30', unit: 'min', text: 'to know if your case makes sense. The Discovery Call.' },
      { value: '1', unit: 'wk', text: 'for the process diagnosis and proposal.' },
      { value: '8', unit: 'wk', text: 'from first meeting to a working system.' },
      { value: '24', unit: 'h', text: 'at most to get back to you.' }
    ]
  },
  process: {
    label: '(07) — Process',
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
    accent: 'your plant.',
    text: 'Tell us which process eats most of your hours. In 30 minutes we tell you whether AI can solve it, and how.',
    cta: 'Book your Discovery Call',
    secondary: 'Or write to',
    trust: ['30 min', 'No commitment', 'Reply within 24h']
  }
}

export const HOME = { es, en }
export type HomeContent = typeof es
