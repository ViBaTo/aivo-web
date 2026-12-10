import type { Lang } from './home'

/** Copy for Soluciones, Proceso and Nosotros. Manufacturers only; no invented figures. */
const es = {
  solutions: {
    meta: {
      title: 'Soluciones de IA para fabricantes',
      description:
        'Automatización e IA a medida para oficina técnica, equipo comercial y planta. Encima de tu ERP, tu CAD y tus hojas de cálculo.'
    },
    hero: {
      label: '(01) — Soluciones',
      right: 'Oficina técnica / Comercial / Planta',
      line1: 'Lo que montamos',
      accent: 'en tu fábrica.',
      intro: 'No vendemos un producto cerrado. Construimos la pieza que le falta a tu proceso, a medida y encima de lo que ya usas.',
      cta: 'Agenda tu Discovery Call',
      secondary: 'Calcula tu ahorro'
    },
    sectorsLabel: '(01) — Dónde se gana',
    stack: {
      label: '(02) — Encaja con lo que tienes',
      title: 'No cambias de herramientas.',
      accent: 'Las conectamos.',
      text: 'Trabajamos sobre los sistemas que ya usa tu equipo. Si los datos existen en algún sitio, se pueden leer, cruzar y automatizar.',
      items: ['ERP', 'CAD', 'Excel', 'Correo', 'PDF', 'Bases de datos'],
      cta: '¿Funciona con mi ERP? Pregúntanos'
    },
    casesLabel: '(03) — Proyectos tipo'
  },
  process: {
    meta: {
      title: 'Proceso: de la idea a producción',
      description:
        'Cómo trabajamos: diagnóstico, diseño, construcción en sprints semanales y lanzamiento. Un piloto típico está en producción en unas ocho semanas.'
    },
    hero: {
      label: '(03) — Proceso',
      right: 'Piloto típico · 8 semanas',
      line1: 'De la idea a producción.',
      accent: 'Sin sorpresas.',
      intro: 'Empezamos por un proceso acotado, con precio y plazos cerrados antes de construir, y cada semana ves avances funcionando.',
      cta: 'Agenda tu Discovery Call',
      secondary: 'Calcula tu ahorro'
    },
    stepsLabel: '(01) — Paso a paso',
    cols: { what: 'Qué hacemos', output: 'Qué te llevas', you: 'Qué necesitamos de ti' },
    steps: [
      {
        title: 'Hablamos',
        when: 'Semana 1',
        lead: 'Entendemos tu operativa y detectamos dónde la IA rinde más.',
        what: ['Conversación a fondo sobre cómo trabajáis', 'Análisis del proceso que más horas se lleva', 'Primeras mejoras rápidas identificadas'],
        output: 'Diagnóstico y propuesta cerrada',
        you: 'Dos o tres reuniones y acceso a la información del proceso'
      },
      {
        title: 'Diseñamos',
        when: 'Semanas 2–3',
        lead: 'Arquitectura, flujos y prototipos que puedes tocar.',
        what: ['Diseño técnico de la solución', 'Flujos de trabajo con tu equipo', 'Prototipo funcional'],
        output: 'Especificación, prototipo y plan de desarrollo',
        you: 'Opinión y validación de lo que te enseñamos'
      },
      {
        title: 'Construimos',
        when: 'Semanas 4–8',
        lead: 'Sprints semanales con demo. Integración con tus sistemas.',
        what: ['Una demo cada semana', 'Pruebas y ajustes continuos', 'Conexión con tu ERP y tus herramientas'],
        output: 'Sistema funcionando y documentado',
        you: 'Revisión semanal y pruebas con usuarios reales'
      },
      {
        title: 'Lanzamos',
        when: 'Cuando esté listo',
        lead: 'Despliegue, formación del equipo y acompañamiento.',
        what: ['Puesta en producción', 'Formación de las personas que lo usan', 'Seguimiento de los primeros días'],
        output: 'Sistema en uso, guías y soporte',
        you: 'Que el equipo lo use y nos cuente qué falla'
      },
      {
        title: 'Evolucionamos',
        when: 'Después',
        lead: 'Cuando el piloto da resultado, lo mejoramos y lo llevamos a más procesos.',
        what: ['Mejoras a partir de los datos de uso', 'Nuevas funciones según necesidades', 'Soporte técnico continuo'],
        output: 'Mejoras continuas e informes de rendimiento',
        you: 'Decidir contigo qué proceso va después'
      }
    ],
    cta: 'Empezar es más fácil de lo que crees',
    faqLabel: '(02) — Preguntas'
  },
  about: {
    meta: {
      title: 'Nosotros: quién hay detrás de AIVO',
      description:
        'AIVO es la rama a medida de VIBATO. Desde Valencia construimos IA y automatización para fabricantes, y nos quedamos hasta que funciona.'
    },
    hero: {
      label: '(04) — Nosotros',
      right: 'Valencia, ES',
      line1: 'Construimos.',
      accent: 'No solo asesoramos.',
      intro: 'Desde Valencia entramos en tu proceso, construimos la pieza que falta y nos quedamos hasta que funciona.',
      cta: 'Agenda tu Discovery Call',
      secondary: 'Ver el caso OMIO'
    },
    whyLabel: '(01) — Cómo trabajamos',
    story: {
      label: '(02) — De dónde venimos',
      title: 'Parte de',
      accent: 'VIBATO.',
      paragraphs: [
        'AIVO es la rama a medida de VIBATO: la parte de la casa que diseña y construye soluciones de inteligencia artificial para empresas concretas, con sus procesos y sus sistemas.',
        'De esos proyectos nacen productos. Dossier, nuestro software de fichas técnicas automáticas, salió de un proyecto de automatización para un fabricante.',
        'Por eso preferimos empezar pequeño: un piloto acotado, que se pueda medir, antes de hablar de nada más grande.'
      ],
      facts: [
        { k: 'Sede', v: 'Poeta Querol 7, Valencia' },
        { k: 'Trabajamos con', v: 'Fabricantes de la Comunidad Valenciana' },
        { k: 'Productos propios', v: 'Dossier · FlipBook' }
      ]
    },
    quoteLabel: '(03) — Lo que dicen'
  }
}

const en: typeof es = {
  solutions: {
    meta: {
      title: 'AI solutions for manufacturers',
      description:
        'Custom automation and AI for the technical office, the sales team and the plant. On top of your ERP, your CAD and your spreadsheets.'
    },
    hero: {
      label: '(01) — Solutions',
      right: 'Technical office / Sales / Plant',
      line1: 'What we build',
      accent: 'in your factory.',
      intro: "We don't sell a closed product. We build the piece your process is missing, made to measure and on top of what you already use.",
      cta: 'Book your Discovery Call',
      secondary: 'Estimate your savings'
    },
    sectorsLabel: '(01) — Where you gain',
    stack: {
      label: '(02) — Fits what you have',
      title: "You don't change tools.",
      accent: 'We connect them.',
      text: 'We work on the systems your team already uses. If the data exists somewhere, it can be read, combined and automated.',
      items: ['ERP', 'CAD', 'Excel', 'Email', 'PDF', 'Databases'],
      cta: 'Does it work with my ERP? Ask us'
    },
    casesLabel: '(03) — Typical projects'
  },
  process: {
    meta: {
      title: 'Process: from idea to production',
      description:
        'How we work: diagnosis, design, weekly build sprints and launch. A typical pilot is in production in about eight weeks.'
    },
    hero: {
      label: '(03) — Process',
      right: 'Typical pilot · 8 weeks',
      line1: 'From idea to production.',
      accent: 'No surprises.',
      intro: 'We start with one bounded process, with a fixed price and timeline before building, and every week you see working progress.',
      cta: 'Book your Discovery Call',
      secondary: 'Estimate your savings'
    },
    stepsLabel: '(01) — Step by step',
    cols: { what: 'What we do', output: 'What you get', you: 'What we need from you' },
    steps: [
      {
        title: 'We talk',
        when: 'Week 1',
        lead: 'We understand your operation and find where AI pays off most.',
        what: ['An in-depth conversation about how you work', 'Analysis of the process that takes the most hours', 'First quick wins identified'],
        output: 'Diagnosis and a fixed proposal',
        you: 'Two or three meetings and access to the process information'
      },
      {
        title: 'We design',
        when: 'Weeks 2–3',
        lead: 'Architecture, flows and prototypes you can touch.',
        what: ['Technical design of the solution', 'Workflows with your team', 'Working prototype'],
        output: 'Specification, prototype and build plan',
        you: 'Feedback and sign-off on what we show you'
      },
      {
        title: 'We build',
        when: 'Weeks 4–8',
        lead: 'Weekly sprints with a demo. Integration with your systems.',
        what: ['A demo every week', 'Continuous testing and adjustments', 'Connection to your ERP and your tools'],
        output: 'A working, documented system',
        you: 'A weekly review and tests with real users'
      },
      {
        title: 'We launch',
        when: 'When it is ready',
        lead: 'Deployment, team training and support.',
        what: ['Go-live', 'Training for the people who use it', 'Follow-up during the first days'],
        output: 'System in use, guides and support',
        you: 'Your team using it and telling us what fails'
      },
      {
        title: 'We evolve',
        when: 'Afterwards',
        lead: 'When the pilot delivers, we improve it and take it to more processes.',
        what: ['Improvements based on usage data', 'New features as needs appear', 'Ongoing technical support'],
        output: 'Continuous improvements and performance reports',
        you: 'Deciding with us which process comes next'
      }
    ],
    cta: 'Getting started is easier than you think',
    faqLabel: '(02) — Questions'
  },
  about: {
    meta: {
      title: 'About: who is behind AIVO',
      description:
        'AIVO is the bespoke arm of VIBATO. From Valencia we build AI and automation for manufacturers, and we stay until it works.'
    },
    hero: {
      label: '(04) — About',
      right: 'Valencia, ES',
      line1: 'We build.',
      accent: "We don't just advise.",
      intro: 'From Valencia we step into your process, build the missing piece and stay until it works.',
      cta: 'Book your Discovery Call',
      secondary: 'See the OMIO case'
    },
    whyLabel: '(01) — How we work',
    story: {
      label: '(02) — Where we come from',
      title: 'Part of',
      accent: 'VIBATO.',
      paragraphs: [
        'AIVO is the bespoke arm of VIBATO: the part of the house that designs and builds artificial intelligence solutions for specific companies, with their processes and their systems.',
        'Products are born from those projects. Dossier, our automatic technical sheet software, came out of an automation project for a manufacturer.',
        'That is why we prefer to start small: a bounded pilot that can be measured, before talking about anything bigger.'
      ],
      facts: [
        { k: 'Based at', v: 'Poeta Querol 7, Valencia' },
        { k: 'We work with', v: 'Manufacturers in the Valencia region' },
        { k: 'Own products', v: 'Dossier · FlipBook' }
      ]
    },
    quoteLabel: '(03) — What they say'
  }
}

export const PAGES = { es, en } satisfies Record<Lang, typeof es>
