import { useLocale } from 'next-intl'
import { HOME, type Lang } from '@/content/home'
import { FinalCta } from '@/components/editorial/sections'

/** Shared closing CTA used by every secondary page. */
export function FinalCTA() {
  const locale = useLocale() as Lang
  return <FinalCta c={(HOME[locale] ?? HOME.es).final} />
}
