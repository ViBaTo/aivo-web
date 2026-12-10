'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/routing'
import type { HomeContent } from '@/content/home'

const WEEKS = 46

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step = 1
}: {
  label: string
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  step?: number
}) {
  return (
    <label className='block border-t border-paper/20 pt-4'>
      <span className='label text-steel'>{label}</span>
      <input
        type='number'
        inputMode='decimal'
        min={min}
        max={max}
        step={step}
        value={Number.isNaN(value) ? '' : value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        className='display mt-2 block w-full bg-transparent text-6xl text-paper outline-none focus:text-signal lg:text-7xl'
      />
    </label>
  )
}

export function Calculator({ c }: { c: HomeContent['calculator'] }) {
  const locale = useLocale()
  const [people, setPeople] = useState(2)
  const [hours, setHours] = useState(8)
  const [cost, setCost] = useState(25)
  const [share, setShare] = useState(60)

  const safe = (n: number, max: number) => (Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0)
  const totalHours = Math.round(safe(people, 500) * safe(hours, 60) * WEEKS * (share / 100))
  const money = Math.round(totalHours * safe(cost, 500))
  const weeks = Math.round(totalHours / 40)
  const nf = new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB')

  return (
    <div className='grid-12 mt-16 gap-y-14 lg:mt-24'>
      <div className='col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-5'>
        <Field label={c.fields.people} value={people} onChange={setPeople} min={1} max={500} />
        <Field label={c.fields.hours} value={hours} onChange={setHours} min={1} max={60} />
        <Field label={c.fields.cost} value={cost} onChange={setCost} min={1} max={500} />
        <label className='block border-t border-paper/20 pt-4'>
          <span className='label text-steel'>{c.fields.share}</span>
          <span className='display mt-2 block text-6xl lg:text-7xl'>{share}%</span>
          <input
            type='range'
            min={10}
            max={90}
            step={5}
            value={share}
            onChange={(e) => setShare(Number(e.target.value))}
            className='mt-3 w-full accent-signal'
            aria-label={c.fields.share}
          />
        </label>
      </div>

      <div className='col-span-12 lg:col-span-6 lg:col-start-7' aria-live='polite'>
        <p className='display text-figure leading-[0.8] text-signal'>
          {nf.format(money)}
          <span className='serif ml-3 text-[0.4em]'>€</span>
        </p>
        <p className='label mt-5'>{c.result.money}</p>
        <div className='mt-10 grid grid-cols-2 gap-6 border-t border-paper/20 pt-6'>
          <div>
            <p className='display text-5xl lg:text-6xl'>{nf.format(totalHours)}</p>
            <p className='label mt-3 text-steel'>{c.result.hours}</p>
          </div>
          <div>
            <p className='display text-5xl lg:text-6xl'>{nf.format(weeks)}</p>
            <p className='label mt-3 text-steel'>{c.result.weeks}</p>
          </div>
        </div>
        <Link
          href={{ pathname: '/contacto', query: { horas: totalHours, ahorro: money } }}
          data-cta='calculator'
          className='group mt-12 inline-flex h-16 items-center gap-6 whitespace-nowrap bg-signal px-7 text-lg font-medium tracking-tight text-ink transition-colors duration-300 hover:bg-paper lg:h-[4.5rem] lg:px-9'
        >
          <span>{c.cta}</span>
          <span className='transition-transform duration-500 group-hover:translate-x-2'>→</span>
        </Link>
        <p className='mt-8 max-w-md text-sm text-steel'>{c.note}</p>
      </div>
    </div>
  )
}
