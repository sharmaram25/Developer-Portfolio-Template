import type { Variants } from 'framer-motion'

// Shared motion tokens so every section moves the same way.
// Framer Motion automatically tones these down for visitors who prefer
// reduced motion (see <MotionConfig reducedMotion="user"> in App.tsx).

/** Smooth "expo-out" curve used across the site. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOutExpo },
  },
}

export const staggerChildren = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

/** Reveal once, slightly before the element is fully on screen. */
export const revealViewport = { once: true, margin: '0px 0px -12% 0px' } as const
