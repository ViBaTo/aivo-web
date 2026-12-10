'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/routing'
import { SITE_CONFIG } from '@/lib/constants'
import { leadSchema } from '@/lib/validations'
import type { HomeContent } from '@/content/home'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'sending' | 'success' | 'error'

const inputClass =
  'mt-2 block w-full border-b border-ink/30 bg-transparent pb-3 text-2xl tracking-tight outline-none transition-colors placeholder:text-ink/25 focus:border-signal lg:text-3xl'

export function LeadForm({ c }: { c: HomeContent['contact'] }) {
  const locale = useLocale()
  const sp = useSearchParams()
  const horas = Number(sp.get('horas')) || 0
  const ahorro = Number(sp.get('ahorro')) || 0
  const nf = new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB')
  const estimate = horas > 0 && ahorro > 0 ? `${nf.format(horas)} h / ${nf.format(ahorro)} €` : ''

  const [status, setStatus] = useState<Status>('idle')
  const [bad, setBad] = useState<string[]>([])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data = {
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      contact: String(fd.get('contact') ?? ''),
      challenge: String(fd.get('challenge') ?? ''),
      website: String(fd.get('website') ?? ''),
      privacyConsent: fd.get('privacyConsent') === 'on',
      estimate,
      locale
    }
    const parsed = leadSchema.safeParse(data)
    if (!parsed.success) {
      setBad(parsed.error.issues.map((i) => String(i.path[0])))
      return
    }
    setBad([])
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data)
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p role='status' className='serif text-5xl leading-tight lg:text-6xl'>
        {c.success}
      </p>
    )
  }

  const err = (k: string) => bad.includes(k)

  return (
    <form onSubmit={onSubmit} noValidate className='space-y-10' data-cta='lead-form'>
      <div className='grid gap-10 sm:grid-cols-2'>
        <label className='block'>
          <span className={cn('label', err('name') ? 'text-signal' : 'text-steel')}>{c.fields.name} *</span>
          <input name='name' autoComplete='name' className={inputClass} />
        </label>
        <label className='block'>
          <span className={cn('label', err('company') ? 'text-signal' : 'text-steel')}>{c.fields.company} *</span>
          <input name='company' autoComplete='organization' className={inputClass} />
        </label>
      </div>
      <label className='block'>
        <span className={cn('label', err('contact') ? 'text-signal' : 'text-steel')}>{c.fields.contact} *</span>
        <input name='contact' autoComplete='email' className={inputClass} />
      </label>
      <label className='block'>
        <span className='label text-steel'>{c.fields.challenge}</span>
        <textarea name='challenge' rows={3} placeholder={c.fields.challengeHint} className={cn(inputClass, 'resize-none')} />
      </label>

      {/* Honeypot */}
      <input name='website' tabIndex={-1} autoComplete='off' aria-hidden className='hidden' />

      {estimate && (
        <p className='label'>
          {c.estimate} <span className='text-signal'>{estimate}</span>
        </p>
      )}

      <label className='flex items-start gap-3'>
        <input type='checkbox' name='privacyConsent' className='mt-1 h-4 w-4 accent-signal' />
        <span className={cn('text-sm', err('privacyConsent') ? 'text-signal' : 'text-steel')}>
          {c.consent}{' '}
          <Link href='/privacidad' className='underline'>
            {c.consentLink}
          </Link>
          .
        </span>
      </label>

      {bad.length > 0 && <p className='label text-signal'>{c.invalid}</p>}
      {status === 'error' && (
        <p role='alert' className='text-lg text-signal'>
          {c.error}{' '}
          <a href={`mailto:${SITE_CONFIG.contact.email}`} className='underline'>
            {SITE_CONFIG.contact.email}
          </a>
        </p>
      )}

      <button
        type='submit'
        disabled={status === 'sending'}
        className='group inline-flex h-16 w-full items-center justify-between gap-6 bg-signal px-7 text-lg font-medium tracking-tight text-ink transition-colors duration-300 hover:bg-ink hover:text-paper disabled:opacity-60 sm:w-auto lg:h-[4.5rem] lg:px-9'
      >
        <span>{status === 'sending' ? c.sending : c.submit}</span>
        <span className='transition-transform duration-500 group-hover:translate-x-2'>→</span>
      </button>
    </form>
  )
}
