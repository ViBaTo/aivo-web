'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Send, Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { FadeIn } from '@/components/animations'

export function NewsletterSection() {
  const t = useTranslations('blog.newsletter')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // TODO: Implement actual newsletter signup
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className='section-padding bg-midnight-deeper'>
      <div className='container-custom'>
        <FadeIn className='mx-auto max-w-2xl text-center'>
          <h2 className='font-display text-3xl font-bold text-white sm:text-4xl'>
            {t('title')}
          </h2>
          <p className='mt-4 text-lg text-gray-300'>{t('subtitle')}</p>

          {status === 'success' ? (
            <div className='mt-8 flex items-center justify-center gap-2 text-success'>
              <CheckCircle className='h-6 w-6' />
              <span className='text-lg'>{t('success')}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='mt-8'>
              <div className='flex flex-col gap-4 sm:flex-row'>
                <Input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('placeholder')}
                  required
                  className='flex-1 bg-midnight-dark border-midnight-light text-white placeholder:text-gray-500'
                />
                <Button type='submit' disabled={status === 'loading'}>
                  {status === 'loading' ? (
                    <Loader2 className='h-5 w-5 animate-spin' />
                  ) : (
                    <>
                      <Send className='mr-2 h-5 w-5' />
                      {t('cta')}
                    </>
                  )}
                </Button>
              </div>
              <p className='mt-4 text-sm text-gray-500'>{t('privacy')}</p>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  )
}
