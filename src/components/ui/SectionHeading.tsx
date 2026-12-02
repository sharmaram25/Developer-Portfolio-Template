import { motion } from 'framer-motion'
import { fadeInUp, revealViewport, staggerChildren } from '../../utils/animations'
import { cn } from '../../lib/utils'
import type { SectionCopy } from '../../types/portfolio'

interface SectionHeadingProps extends Pick<SectionCopy, 'eyebrow' | 'title' | 'highlight' | 'description'> {
  /** `light` = section with a light background, `dark` = dark background. */
  tone?: 'light' | 'dark'
  id?: string
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  tone = 'light',
  id,
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <motion.header
      className={cn('mx-auto mb-14 max-w-3xl text-center sm:mb-20', className)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={staggerChildren(0.08)}
    >
      {eyebrow && (
        <motion.p
          variants={fadeInUp}
          className={cn(
            'mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ring-inset',
            dark
              ? 'bg-white/5 text-primary-300 ring-white/10'
              : 'bg-primary-50 text-primary-700 ring-primary-200/70',
          )}
        >
          <span
            aria-hidden
            className={cn('size-1.5 rounded-full', dark ? 'bg-primary-400' : 'bg-primary-600')}
          />
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        id={id}
        variants={fadeInUp}
        className={cn(
          'text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl',
          dark ? 'text-white' : 'text-slate-900',
        )}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className={dark ? 'gradient-text' : 'gradient-text-deep'}>{highlight}</span>
          </>
        )}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeInUp}
          className={cn(
            'mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl',
            dark ? 'text-slate-300' : 'text-slate-600',
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.header>
  )
}
