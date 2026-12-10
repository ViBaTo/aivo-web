import type { Lang } from './home'

/** Copy for /casos. Only confirmed data: OMIO Atelier is the one real case. */
const es = {
  hero: {
    label: '(02) — Casos',
    right: 'Industria · Comunidad Valenciana',
    line1: 'Resultados medidos',
    accent: 'en una fábrica real.',
    intro: 'Un caso real con sus cifras y los proyectos que montamos para fabricantes como tú.',
    cta: 'Agenda tu Discovery Call',
    secondary: 'Calcula tu ahorro'
  },
  omioLabel: '(01) — Caso real · OMIO Atelier',
  scope: {
    label: '(02) — Qué se automatizó en OMIO',
    title: 'Cuatro frentes,',
    accent: 'un solo sistema.',
    items: [
      { area: 'Estudios y presupuestos', text: 'Preparación de estudios, presupuestos y generación de ofertas.' },
      { area: 'Proveedores', text: 'Comunicación con proveedores, con menos idas y venidas.' },
      { area: 'Gestión comercial', text: 'Seguimiento de contactos y envío automático de correos personalizados.' },
      { area: 'Centralización', text: 'Todo centralizado en un solo sitio.' }
    ]
  },
  casesLabel: '(03) — Qué más construimos'
}

const en: typeof es = {
  hero: {
    label: '(02) — Cases',
    right: 'Manufacturing · Valencia region',
    line1: 'Measured results',
    accent: 'in a real factory.',
    intro: 'One real case with its figures, and the projects we build for manufacturers like you.',
    cta: 'Book your Discovery Call',
    secondary: 'Estimate your savings'
  },
  omioLabel: '(01) — Real case · OMIO Atelier',
  scope: {
    label: '(02) — What was automated at OMIO',
    title: 'Four fronts,',
    accent: 'one system.',
    items: [
      { area: 'Studies and quotes', text: 'Preparing studies, quotes and offers.' },
      { area: 'Suppliers', text: 'Supplier communication, with less back and forth.' },
      { area: 'Sales management', text: 'Following up contacts and sending personalised emails automatically.' },
      { area: 'Centralisation', text: 'Everything centralised in one place.' }
    ]
  },
  casesLabel: '(03) — What else we build'
}

export const CASES = { es, en } satisfies Record<Lang, typeof es>
