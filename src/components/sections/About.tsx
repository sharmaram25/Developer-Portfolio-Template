import { motion } from 'framer-motion'
import portfolio from '../../data/portfolio'
import { icons } from '../../lib/icons'
import { fadeInUp, revealViewport, staggerChildren } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

const { about } = portfolio

// Icon tile gradients, cycled through skill groups.
const tileGradients = [
  'from-primary-600 to-cyan-500',
  'from-violet-600 to-secondary-500',
  'from-emerald-600 to-teal-500',
  'from-accent-600 to-rose-500',
  'from-indigo-600 to-primary-500',
  'from-secondary-600 to-accent-500',
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-white">
      {/* Decorative background — static gradients are far cheaper than blurred, blended blobs */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-24 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(216_180_254/0.35),transparent)]" />
        <div className="absolute -right-40 top-10 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(254_215_170/0.4),transparent)]" />
        <div className="absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(186_230_253/0.35),transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          id="about-title"
          eyebrow={about.eyebrow}
          title={about.title}
          highlight={about.highlight}
          description={about.description}
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Story + stats */}
          <Reveal>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{about.storyTitle}</h3>
            <div className="mt-6 space-y-5 text-pretty text-lg leading-relaxed text-slate-600">
              {about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {about.stats.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
                {about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-soft backdrop-blur-sm"
                  >
                    <dt className="text-sm font-medium leading-snug text-slate-600">{stat.label}</dt>
                    <dd className="gradient-text-deep order-first mb-1 text-3xl font-bold tracking-tight sm:text-4xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>

          {/* Values */}
          {about.values.length > 0 && (
            <motion.ul
              className="grid gap-5 sm:grid-cols-2"
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={staggerChildren(0.08)}
            >
              {about.values.map((value) => {
                const Icon = icons[value.icon]
                return (
                  <motion.li
                    key={value.title}
                    variants={fadeInUp}
                    whileHover={{ y: -4 }}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary-200 hover:shadow-lifted"
                  >
                    <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-100 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white group-hover:ring-primary-600">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h4 className="text-lg font-semibold text-slate-900">{value.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{value.description}</p>
                  </motion.li>
                )
              })}
            </motion.ul>
          )}
        </div>

        {/* Skills */}
        {about.skills.length > 0 && (
          <div className="mt-24 sm:mt-32">
            <Reveal>
              <h3 className="mb-12 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {about.skillsTitle}{' '}
                {about.skillsHighlight && <span className="gradient-text-deep">{about.skillsHighlight}</span>}
              </h3>
            </Reveal>
            <motion.ul
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]"
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={staggerChildren(0.08)}
            >
              {about.skills.map((group, i) => {
                const Icon = icons[group.icon]
                return (
                  <motion.li
                    key={group.category}
                    variants={fadeInUp}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-shadow duration-300 hover:shadow-lifted"
                  >
                    <div className="mb-5 flex items-center gap-4">
                      <span
                        className={`grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md ${tileGradients[i % tileGradients.length]}`}
                      >
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{group.category}</h4>
                        <p className="text-sm text-slate-600">{group.items.length} skills</p>
                      </div>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="chip chip-light text-[13px]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                )
              })}
            </motion.ul>
          </div>
        )}
      </div>
    </section>
  )
}
