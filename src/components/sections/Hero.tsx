import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, FileText } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { linkProps } from '../../lib/utils'
import { sectionLinks } from '../../lib/sections'
import { easeOutExpo, fadeInUp, staggerChildren } from '../../utils/animations'
import SocialLinks from '../ui/SocialLinks'

// three.js is ~600 KB — load it in its own chunk after the page has painted.
const Scene3D = lazy(() => import('../3D/Scene3D'))

const { hero, personal } = portfolio
const nextSection = sectionLinks[1]
// Long names get a slightly smaller headline so words don't break on small phones.
const longestWord = Math.max(...personal.name.split(/s+/).map((word) => word.length))
const nameSize =
  longestWord > 9 || personal.name.length > 24
    ? 'text-[clamp(2.25rem,8.5vw,6rem)]'
    : 'text-[clamp(2.75rem,11vw,7.5rem)]'

// Deterministic particle layout (no Math.random during render → no re-shuffles).
const particles = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${30 + ((i * 53) % 65)}%`,
  size: 2 + (i % 3),
  duration: `${5 + (i % 5)}s`,
  delay: `${(i * 0.7) % 5}s`,
}))

/** Mount the 3D scene once the browser is idle, so it never delays first paint. */
function useIdleMount() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(id)
  }, [])
  return ready
}

function RotatingTitle({ titles }: { titles: string[] }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (titles.length < 2 || reduceMotion) return
    const id = setInterval(() => setIndex((i) => (i + 1) % titles.length), 2800)
    return () => clearInterval(id)
  }, [titles.length, reduceMotion])

  if (titles.length === 0) return null

  // All titles share one grid cell, so the line is always as wide as the longest
  // title — the headline never jumps when the text changes.
  return (
    <>
      {/* Screen readers get the full list once instead of a constantly changing word. */}
      <span className="sr-only">{titles.join(', ')}</span>
      <span aria-hidden className="relative mt-1 grid justify-items-center text-secondary-300">
      {titles.map((title) => (
        <span key={title} className="invisible col-start-1 row-start-1">
          {title}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={titles[index]}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
      </span>
    </>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { margin: '0px 0px -10% 0px' })
  const reduceMotion = useReducedMotion()
  const sceneReady = useIdleMount()

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-slate-950 pb-28 pt-28 sm:pb-32"
    >
      {/* Background layers (back to front) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-violet-950 to-slate-950" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(14_165_233/0.18),transparent_70%),radial-gradient(ellipse_50%_40%_at_80%_100%,rgb(217_70_239/0.16),transparent_70%)]"
      />
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 -z-10 opacity-60" />

      {/* 3D scene */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {sceneReady && (
          <Suspense fallback={null}>
            <motion.div
              className="size-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            >
              <Scene3D paused={!inView} still={!!reduceMotion} />
            </motion.div>
          </Suspense>
        )}
      </div>

      {/* Vignette keeps the text readable on top of the shapes */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgb(2_6_23/0.55),transparent_75%)]"
      />

      {/* Particles (pure CSS) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 motion-reduce:hidden">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute animate-rise rounded-full bg-white/40"
            style={
              {
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                '--duration': p.duration,
                '--delay': p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="container-page relative text-center"
        variants={staggerChildren(0.12, 0.15)}
        initial="hidden"
        animate="visible"
      >
        {personal.availability?.open && (
          <motion.div variants={fadeInUp} className="mb-8 flex justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {personal.availability.label}
            </span>
          </motion.div>
        )}

        <motion.p
          variants={fadeInUp}
          className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary-300 sm:text-base"
        >
          {hero.greeting}
        </motion.p>

        <motion.h1
          variants={fadeInUp}
          className={`text-balance pb-2 ${nameSize} hyphens-auto font-extrabold leading-[1.02] tracking-tight [overflow-wrap:anywhere]`}
        >
          <span className="gradient-text">{personal.name}</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-5 max-w-4xl text-balance text-2xl font-light leading-snug text-white sm:text-3xl lg:text-4xl"
        >
          {hero.titlePrefix && <span className="block">{hero.titlePrefix}</span>}
          <RotatingTitle titles={hero.rotatingTitles} />
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl"
        >
          {hero.description}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-11 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
        >
          <a {...linkProps(hero.primaryCta.href)} className="group btn btn-lg btn-primary">
            {hero.primaryCta.label}
            <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
          <a {...linkProps(hero.secondaryCta.href)} className="btn btn-lg btn-outline-dark">
            {hero.secondaryCta.label}
          </a>
          {personal.resumeUrl && (
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg text-slate-200 hover:text-white sm:px-4"
            >
              <FileText className="size-5" aria-hidden />
              Résumé
            </a>
          )}
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-12 flex justify-center">
          <SocialLinks tone="dark" />
        </motion.div>
      </motion.div>

      {/* Scroll cue — anchored to the section so it never overlaps the buttons */}
      {nextSection && (
      <motion.a
        href={`#${nextSection.id}`}
        aria-label={`Scroll to ${nextSection.label}`}
        className="group absolute inset-x-0 bottom-6 mx-auto hidden w-fit flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-white [@media(min-height:720px)]:flex"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: easeOutExpo }}
      >
        Scroll
        <span className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-colors group-hover:border-white/40">
          <ChevronDown className="size-5 animate-scroll-hint" aria-hidden />
        </span>
      </motion.a>
      )}
    </section>
  )
}
