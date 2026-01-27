import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/Button'
import { Home } from 'lucide-react'

export default function NotFound() {
  const t = useTranslations('404')

  return (
    <section className='flex min-h-screen items-center justify-center bg-gradient-hero'>
      <div className='container-custom text-center'>
        <h1 className='font-display text-9xl font-bold text-accent'>404</h1>
        <h2 className='mt-4 font-display text-3xl font-bold text-white sm:text-4xl'>
          {t('title')}
        </h2>
        <p className='mx-auto mt-4 max-w-md text-lg text-gray-300'>
          {t('description')}
        </p>
        <div className='mt-8'>
          <Button asChild size='lg'>
            <Link href='/'>
              <Home className='mr-2 h-5 w-5' />
              {t('cta')}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
