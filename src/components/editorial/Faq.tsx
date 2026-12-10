'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ul>
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <li key={it.q} className='border-t border-ink/15 last:border-b'>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className='flex w-full items-baseline justify-between gap-6 py-6 text-left'
            >
              <span className='display text-2xl lg:text-4xl'>{it.q}</span>
              <span
                aria-hidden
                className='display text-3xl text-signal transition-transform duration-500'
                style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className='overflow-hidden'
                >
                  <p className='max-w-2xl pb-8 text-lg text-steel'>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
