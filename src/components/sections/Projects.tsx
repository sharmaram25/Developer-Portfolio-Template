import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { ArrowUpRight, Github, Plus, Star } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { cn, linkProps } from '../../lib/utils'
import { easeOutExpo } from '../../utils/animations'
import type { Project } from '../../types/portfolio'
import SectionHeading from '../ui/SectionHeading'
import ProjectCover from '../ui/ProjectCover'
import Reveal from '../ui/Reveal'

const { projects } = portfolio
const ALL = 'All'
const MAX_TAGS = 5

// Featured first, otherwise keep the order from the data file.
const sortedProjects = [...projects.items].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

// Filters are generated from the categories actually used, with counts.
const categories = [
  { name: ALL, count: sortedProjects.length },
  ...Array.from(new Set(sortedProjects.map((p) => p.category))).map((name) => ({
    name,
    count: sortedProjects.filter((p) => p.category === name).length,
  })),
]

/** Moves a soft spotlight with the cursor — writes CSS variables, no re-render. */
function trackPointer(event: React.PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
}

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const [imageFailed, setImageFailed] = useState(false)
  const featured = !!project.featured
  const showImage = project.image && !imageFailed
  const extraTags = project.technologies.length - MAX_TAGS

  return (
    <article
      onPointerMove={trackPointer}
      className={cn(
        'glass-card group relative flex h-full flex-col overflow-hidden transition-[border-color,background-color,box-shadow] duration-500 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]',
        featured && 'md:flex-row',
      )}
    >
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(255 255 255 / 0.07), transparent 45%)',
        }}
      />

      {/* Cover */}
      <div
        className={cn(
          'relative aspect-[16/10] shrink-0 overflow-hidden bg-slate-900',
          featured && 'md:aspect-auto md:min-h-[22rem] md:w-1/2',
        )}
      >
        {showImage ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            width={featured ? 1200 : 800}
            height={featured ? 750 : 500}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
            <ProjectCover title={project.title} category={project.category} />
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent"
        />
        {featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-950 shadow-lg">
            <Star className="size-3.5 fill-current" aria-hidden />
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className={cn('relative flex flex-1 flex-col p-6 sm:p-7', featured && 'md:justify-center md:p-9')}>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          <span className="text-primary-300">{project.category}</span>
          <span aria-hidden className="size-1 rounded-full bg-slate-500" />
          <span>{project.year}</span>
        </p>

        <h3 className={cn('mt-3 font-bold tracking-tight text-white', featured ? 'text-2xl sm:text-3xl' : 'text-xl')}>
          {project.title}
        </h3>
        <p className="mt-3 text-pretty leading-relaxed text-slate-300">
          {featured ? (project.longDescription ?? project.description) : project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech} className="chip chip-dark">
              {tech}
            </li>
          ))}
          {extraTags > 0 && (
            <li className="chip bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10" title={project.technologies.slice(MAX_TAGS).join(', ')}>
              +{extraTags} more
            </li>
          )}
        </ul>

        {(project.liveUrl || project.githubUrl) && (
          <div className="relative z-20 mt-auto flex flex-wrap gap-3 pt-7">
            {project.liveUrl && (
              <a {...linkProps(project.liveUrl)} className="btn btn-sm btn-primary group/link shadow-none">
                Live demo
                <ArrowUpRight
                  className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden
                />
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.githubUrl && (
              <a {...linkProps(project.githubUrl)} className="btn btn-sm btn-outline-dark">
                <Github className="size-4" aria-hidden />
                Source
                <span className="sr-only">code for {project.title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const pageSize = Math.max(1, projects.initiallyVisible)
  const [category, setCategory] = useState(ALL)
  const [visibleCount, setVisibleCount] = useState(pageSize)

  const filtered = useMemo(
    () => (category === ALL ? sortedProjects : sortedProjects.filter((p) => p.category === category)),
    [category],
  )
  const shown = filtered.slice(0, visibleCount)
  const remaining = filtered.length - shown.length

  const selectCategory = (name: string) => {
    setCategory(name)
    setVisibleCount(pageSize)
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-slate-950">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-violet-950 to-slate-950" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_20%_10%,rgb(168_85_247/0.18),transparent_70%),radial-gradient(ellipse_45%_35%_at_85%_80%,rgb(14_165_233/0.14),transparent_70%)]"
      />
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 -z-10 opacity-50" />

      <div className="container-page">
        <SectionHeading
          id="projects-title"
          tone="dark"
          eyebrow={projects.eyebrow}
          title={projects.title}
          highlight={projects.highlight}
          description={projects.description}
        />

        {/* Filters — only when there is more than one category */}
        {categories.length > 2 && (
          <Reveal className="mb-12 flex justify-center">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="scrollbar-none mask-fade-x -mx-5 flex max-w-[calc(100%+2.5rem)] gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:max-w-full sm:flex-wrap sm:justify-center sm:overflow-visible sm:rounded-full sm:border sm:border-white/10 sm:bg-white/[0.04] sm:p-1.5 sm:backdrop-blur-md sm:[mask-image:none]"
            >
              {categories.map(({ name, count }) => {
                const active = category === name
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => selectCategory(name)}
                    aria-pressed={active}
                    className={cn(
                      'relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      active ? 'text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter"
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary-700 to-secondary-600 shadow-lg"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    {name}
                    <span
                      className={cn(
                        'rounded-full px-1.5 text-xs tabular-nums',
                        active ? 'bg-slate-950/35 text-white' : 'bg-white/10 text-slate-300',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        )}

        {/* Grid — `grid-flow-dense` back-fills gaps left by wide featured cards */}
        <ul className="relative grid grid-flow-dense gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, index) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, ease: easeOutExpo, delay: (index % 3) * 0.06 }}
                className={cn(project.featured && 'md:col-span-2')}
              >
                <ProjectCard project={project} priority={index < 2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Pagination */}
        {(remaining > 0 || filtered.length > pageSize) && (
          <div className="mt-14 flex flex-col items-center gap-4">
            <p className="text-sm text-slate-400" aria-live="polite">
              Showing {shown.length} of {filtered.length} projects
            </p>
            {remaining > 0 ? (
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + pageSize)}
                className="btn btn-md btn-outline-dark group"
              >
                <Plus className="size-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden />
                Show {Math.min(remaining, pageSize)} more
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setVisibleCount(pageSize)
                  document.getElementById('projects')?.scrollIntoView()
                }}
                className="btn btn-md btn-outline-dark"
              >
                Show less
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
