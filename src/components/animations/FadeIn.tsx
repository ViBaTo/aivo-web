'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import type { AnimationDirection } from '@/types'

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: AnimationDirection
  distance?: number
  once?: boolean
}

const directionOffset: Record<AnimationDirection, { x?: number; y?: number }> = {
  up: { y: 1 },
  down: { y: -1 },
  left: { x: 1 },
  right: { x: -1 }
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.5,
  direction = 'up',
  distance = 24,
  once = true
}: FadeInProps) {
  const offset = directionOffset[direction]

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: offset.x ? offset.x * distance : 0,
        y: offset.y ? offset.y * distance : 0
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{ once, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
