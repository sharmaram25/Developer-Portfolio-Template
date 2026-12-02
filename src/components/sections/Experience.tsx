import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { cn, formatDuration, formatMonth, linkProps, monthsBetween } from '../../lib/utils'
import { fadeInUp, revealViewport } from '../../utils/animations'
import type { ExperienceItem } from '../../types/portfolio'
import SectionHeading from '../ui/SectionHeading'

const { experience } = portfolio

// Newest first, regardless of the order in the data file.
const items = [...experience.items].sort((a, b) => b.start.localeCompare(a.start))

function Period({ item, className }: { item: ExperienceItem; className?: string }) {
  const current = !item.end
  return (
    <p className={cn('text-sm', className)}>
      <span className="font-semibold text-slate-900">
        <time dateTime={item.start}>{formatMonth(item.start)}</time>
        {' — '}
        {current ? 'Present' : <time dateTime={item.end}>{formatMonth(item.end!)}</time>}
      </span>
      <span className="text-slate-600 md:block">
        <span className="md:hidden"> · </span>
        {formatDuration(monthsBetween(item.start, item.end))}
      </span>
    </p>
  )
}

function TimelineItem({ item }: { item: ExperienceItem }) {
  const current = !item.end

  return (
    <>
      {/* Dot on the timeline */}
      <span
        aria-hidden
        className="absolute left-[11px] top-7 -translate-x-1/2 md:left-[calc(13rem+1.5rem)]"
      >
        {current && <span className="absolute -inset-1.5 animate-ping-slow rounded-full bg-primary-400/40" />}
        <span
          className={cn(
            'relative block size-3.5 rounded-full ring-4 ring-slate-50',
            current ? 'bg-gradient-to-br from-primary-500 to-secondary-500' : 'border-2 border-slate-300 bg-white',
          )}
        />
      </span>

      {/* Left column (desktop): dates, location */}
      <div className="hidden pt-5 text-right md:block">
        <Period item={item} />
        {item.location && (
          <p className="mt-1.5 inline-flex items-center gap-1 text-sm text-slate-600">
            <MapPin className="size-3.5" aria-hidden />
            {item.location}
          </p>
        )}
      </div>

      {/* Card */}
      <article className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary-200 hover:shadow-lifted sm:p-7">
        <div className="mb-3 md:hidden">
          <Period item={item} />
          {item.location && (
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-600">
              <MapPin className="size-3.5" aria-hidden />
              {item.location}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">{item.role}</h3>
            <p className="mt-1 text-[15px] font-medium text-slate-700">
              {item.companyUrl ? (
                <a
                  {...linkProps(item.companyUrl)}
                  className="group inline-flex items-center gap-0.5 text-primary-700 underline-offset-4 hover:underline"
                >
                  {item.company}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              ) : (
                item.company
              )}
              {item.type && <span className="font-normal text-slate-600"> · {item.type}</span>}
            </p>
          </div>
          {current && (
            <span className="chip bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200">
              Current
            </span>
          )}
        </div>

        {item.summary && <p className="mt-4 text-pretty leading-relaxed text-slate-600">{item.summary}</p>}

        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-4 space-y-2">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
                <span
                  aria-hidden
                  className="mt-[9px] size-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500"
                />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {item.technologies && item.technologies.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {item.technologies.map((tech) => (
              <li key={tech} className="chip chip-light">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </article>
    </>
  )
}

export default function Experience() {
  const [expanded, setExpanded] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const limit = Math.max(1, experience.initiallyVisible)
  const hiddenCount = Math.max(0, items.length - limit)
  const visible = expanded ? items : items.slice(0, limit)

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section border-t border-slate-200/70 bg-slate-50"
    >
      <div aria-hidden className="bg-grid-light mask-radial absolute inset-0 -z-10" />

      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow={experience.eyebrow}
          title={experience.title}
          highlight={experience.highlight}
          description={experience.description}
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Timeline line */}
          <span
            aria-hidden
            className="absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-primary-400 via-secondary-300 to-slate-200 md:left-[calc(13rem+1.5rem)]"
          />

          <ol className="space-y-8">
            <AnimatePresence initial={false}>
              {visible.map((item) => (
                <motion.li
                  key={`${item.company}-${item.start}`}
                  className="relative pl-10 md:grid md:grid-cols-[13rem_1fr] md:gap-12 md:pl-0"
                  initial="hidden"
                  whileInView="visible"
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  viewport={revealViewport}
                  variants={fadeInUp}
                >
                  <TimelineItem item={item} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>

          {hiddenCount > 0 && (
            <div className="relative mt-10 flex justify-center md:pl-[calc(13rem+3rem)] md:justify-start">
              <button
                type="button"
                ref={buttonRef}
                onClick={() => {
                  setExpanded((value) => !value)
                  // After collapsing, keep the button in view instead of leaving the visitor further down the page.
                  if (expanded) setTimeout(() => buttonRef.current?.scrollIntoView({ block: 'center' }), 220)
                }}
                aria-expanded={expanded}
                className="btn btn-md btn-outline-light group"
              >
                {expanded ? 'Show less' : `Show ${hiddenCount} more ${hiddenCount === 1 ? 'role' : 'roles'}`}
                <ChevronDown
                  className={cn('size-4 transition-transform duration-300', expanded && 'rotate-180')}
                  aria-hidden
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
