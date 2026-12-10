import { Link } from '@/i18n/routing'
import { CTA_HREF } from '@/lib/cta'
import { cn } from '@/lib/utils'

/** Solid signal block. The main conversion button. */
export function CtaPrimary({
  children,
  id,
  className,
  tone = 'signal'
}: {
  children: React.ReactNode
  id: string
  className?: string
  tone?: 'signal' | 'ink' | 'paper'
}) {
  return (
    <Link
      href={CTA_HREF}
      data-cta={id}
      className={cn(
        'group inline-flex h-16 shrink-0 whitespace-nowrap items-center gap-6 px-7 text-lg font-medium tracking-tight transition-colors duration-300 lg:h-[4.5rem] lg:px-9',
        tone === 'signal' && 'bg-signal text-ink hover:bg-ink hover:text-paper',
        tone === 'ink' && 'bg-ink text-paper hover:bg-paper hover:text-ink',
        tone === 'paper' && 'bg-paper text-ink hover:bg-ink hover:text-paper',
        className
      )}
    >
      <span>{children}</span>
      <span className='transition-transform duration-500 group-hover:translate-x-2'>→</span>
    </Link>
  )
}

/** Big typographic link with growing underline. */
export function CtaText({
  children,
  id,
  href = CTA_HREF,
  className
}: {
  children: React.ReactNode
  id: string
  href?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      data-cta={id}
      className={cn('group inline-flex items-baseline gap-3 text-xl tracking-tight lg:text-2xl', className)}
    >
      <span className='link-underline'>{children}</span>
      <span className='text-signal transition-transform duration-500 group-hover:translate-x-2'>→</span>
    </Link>
  )
}

/** Full-width clickable marquee. */
export function CtaTicker({ items, id, className }: { items: string[]; id: string; className?: string }) {
  const row = [...items, ...items, ...items]
  return (
    <Link
      href={CTA_HREF}
      data-cta={id}
      className={cn('group block overflow-hidden border-y border-ink/15 py-5 lg:py-7', className)}
    >
      <div className='animate-ticker flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]'>
        {[0, 1].map((k) => (
          <div key={k} className='flex' aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className='display flex items-center text-4xl lg:text-6xl'>
                <span className={i % 2 ? 'serif' : ''}>{t}</span>
                <span className='mx-8 text-signal lg:mx-12'>→</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Link>
  )
}

/** Section metadata row: (02) — Label ............ right */
export function SectionMeta({
  label,
  right,
  className
}: {
  label: string
  right?: string
  className?: string
}) {
  return (
    <div className={cn('label flex items-center gap-4', className)}>
      <span>{label}</span>
      <span aria-hidden className='h-px flex-1 bg-current opacity-20' />
      {right && <span className='hidden opacity-60 sm:inline'>{right}</span>}
    </div>
  )
}
