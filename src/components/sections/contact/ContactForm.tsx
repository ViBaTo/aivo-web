'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { contactFormSchema, type ContactFormData } from '@/lib/validations'
import {
  INDUSTRIES,
  COMPANY_SIZES,
  AI_EXPERIENCE_OPTIONS,
  BUDGET_OPTIONS,
  REFERRAL_SOURCES
} from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { Link } from '@/i18n/routing'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const t = useTranslations()
  const [status, setStatus] = useState<FormStatus>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      privacyConsent: false
    }
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      setStatus('success')
      reset()
    } catch (error) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <Card className='p-8 text-center'>
        <CheckCircle className='mx-auto h-16 w-16 text-success' />
        <h3 className='mt-4 font-display text-2xl font-bold text-black'>
          {t('contact.form.success')}
        </h3>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
      <h2 className='font-display text-2xl font-bold text-black'>
        {t('contact.options.form.title')}
      </h2>
      <p className='text-gray-600'>{t('contact.options.form.description')}</p>

      {/* Name & Email */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.name')} *
          </label>
          <Input
            {...register('name')}
            error={!!errors.name}
            placeholder={t('contact.form.namePlaceholder')}
          />
          {errors.name && (
            <p className='mt-1 text-sm text-error'>
              {t(errors.name.message as string)}
            </p>
          )}
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.email')} *
          </label>
          <Input
            type='email'
            {...register('email')}
            error={!!errors.email}
            placeholder={t('contact.form.emailPlaceholder')}
          />
          {errors.email && (
            <p className='mt-1 text-sm text-error'>
              {t(errors.email.message as string)}
            </p>
          )}
        </div>
      </div>

      {/* Phone & Company */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.phone')}
          </label>
          <Input
            type='tel'
            {...register('phone')}
            placeholder={t('contact.form.phonePlaceholder')}
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.company')} *
          </label>
          <Input
            {...register('company')}
            error={!!errors.company}
            placeholder={t('contact.form.companyPlaceholder')}
          />
          {errors.company && (
            <p className='mt-1 text-sm text-error'>
              {t(errors.company.message as string)}
            </p>
          )}
        </div>
      </div>

      {/* Role */}
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-700'>
          {t('contact.form.role')}
        </label>
        <Input {...register('role')} placeholder={t('contact.form.rolePlaceholder')} />
      </div>

      {/* Industry & Company Size */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.industry')} *
          </label>
          <Select {...register('industry')} error={!!errors.industry}>
            <option value=''>{t('contact.form.industryPlaceholder')}</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind.id} value={ind.id}>
                {t(`industries.${ind.id}.name`)}
              </option>
            ))}
          </Select>
          {errors.industry && (
            <p className='mt-1 text-sm text-error'>
              {t(errors.industry.message as string)}
            </p>
          )}
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.companySize')} *
          </label>
          <Select {...register('companySize')} error={!!errors.companySize}>
            <option value=''>{t('contact.form.companySizePlaceholder')}</option>
            {COMPANY_SIZES.map((size) => (
              <option key={size.value} value={size.value}>
                {t(`formOptions.${size.labelKey}`)}
              </option>
            ))}
          </Select>
          {errors.companySize && (
            <p className='mt-1 text-sm text-error'>
              {t(errors.companySize.message as string)}
            </p>
          )}
        </div>
      </div>

      {/* Challenge */}
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-700'>
          {t('contact.form.challenge')} *
        </label>
        <Textarea
          {...register('challenge')}
          error={!!errors.challenge}
          placeholder={t('contact.form.challengePlaceholder')}
          rows={4}
        />
        {errors.challenge && (
          <p className='mt-1 text-sm text-error'>
            {t(errors.challenge.message as string)}
          </p>
        )}
      </div>

      {/* AI Experience & Budget */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.aiExperience')}
          </label>
          <Select {...register('aiExperience')}>
            <option value=''>
              {t('contact.form.aiExperiencePlaceholder')}
            </option>
            {AI_EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(`formOptions.${opt.labelKey}`)}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-gray-700'>
            {t('contact.form.budget')}
          </label>
          <Select {...register('budgetAssigned')}>
            <option value=''>{t('contact.form.budgetPlaceholder')}</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(`formOptions.${opt.labelKey}`)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Referral Source */}
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-700'>
          {t('contact.form.referral')}
        </label>
        <Select {...register('referralSource')}>
          <option value=''>{t('contact.form.referralPlaceholder')}</option>
          {REFERRAL_SOURCES.map((src) => (
            <option key={src.value} value={src.value}>
              {t(`formOptions.${src.labelKey}`)}
            </option>
          ))}
        </Select>
      </div>

      {/* Honeypot field - hidden from users */}
      <input
        type='text'
        {...register('website')}
        className='hidden'
        tabIndex={-1}
        autoComplete='off'
      />

      {/* Privacy consent */}
      <div className='flex items-start gap-3'>
        <input
          type='checkbox'
          {...register('privacyConsent')}
          id='privacy'
          className='mt-1 h-4 w-4 rounded border-gray-300 text-black focus:ring-black'
        />
        <label htmlFor='privacy' className='text-sm text-gray-600'>
          {t('contact.form.privacy')}{' '}
          <Link href='/privacidad' className='text-black underline hover:text-gray-600'>
            {t('contact.form.privacyLink')}
          </Link>
          *
        </label>
      </div>
      {errors.privacyConsent && (
        <p className='text-sm text-error'>
          {t(errors.privacyConsent.message as string)}
        </p>
      )}

      {/* Error message */}
      {status === 'error' && (
        <div className='flex items-center gap-2 rounded-lg bg-error/10 p-4 text-error'>
          <AlertCircle className='h-5 w-5' />
          <span>{t('contact.form.error')}</span>
        </div>
      )}

      {/* Submit button */}
      <Button
        type='submit'
        size='lg'
        className='w-full'
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className='mr-2 h-5 w-5 animate-spin' />
            {t('contact.form.submitting')}
          </>
        ) : (
          <>
            <Send className='mr-2 h-5 w-5' />
            {t('contact.form.submit')}
          </>
        )}
      </Button>
    </form>
  )
}
