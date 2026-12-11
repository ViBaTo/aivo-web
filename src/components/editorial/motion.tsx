'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

/** Each child line slides up from behind a mask. The wrapper (not the
 * masked line) is observed, so long multi-row lines still trigger. */
export function RevealLines({
  lines,
  className,
  delay = 0
}: {
  lines: React.ReactNode[]
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const shown = reduce || inView
  return (
    <span ref={ref} className={className ? `block ${className}` : 'block'}>
      {lines.map((line, i) => (
        <span key={i} className='block overflow-hidden pb-[0.08em]'>
          <motion.span
            className='block'
            initial={reduce ? false : { y: '105%' }}
            animate={shown ? { y: '0%' } : { y: '105%' }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function FadeUp({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Horizontal rule that draws itself left to right. */
export function DrawRule({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left bg-current opacity-20 ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  )
}

export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, to])
  // The real figure is always in the HTML: crawlers and AI assistants that
  // don't run JavaScript would otherwise read "0".
  return (
    <span ref={ref} className={className}>
      <span className='sr-only'>{to}</span>
      <span aria-hidden>{n}</span>
    </span>
  )
}
