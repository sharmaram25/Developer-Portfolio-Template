import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { sectionLinks } from '../../lib/sections'
import { splitName } from '../../lib/utils'
import SocialLinks from '../ui/SocialLinks'
import Reveal from '../ui/Reveal'

const { personal, footer } = portfolio

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [first, rest] = splitName(personal.shortName ?? personal.name)

  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.14),transparent)]" />
        <div className="absolute -bottom-40 right-1/4 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(14_165_233/0.12),transparent)]" />
      </div>
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="container-page pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.2fr]">
          {/* Brand */}
          <Reveal>
            <a href="#home" className="text-3xl font-bold tracking-tight">
              <span className="text-white">{first}</span>
              {rest && <span className="sr-only"> </span>}
              {rest && <span className="gradient-text">{rest}</span>}
            </a>
            <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-slate-300">{footer.tagline}</p>
            <SocialLinks tone="dark" className="mt-7" />
          </Reveal>

          {/* Quick links */}
          <Reveal delay={0.05}>
            <nav aria-label="Footer">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Quick links</h3>
              <ul className="mt-5 space-y-3">
                {sectionLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="inline-block text-slate-300 transition duration-300 hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.1}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Get in touch</h3>
            <ul className="mt-5 space-y-3 text-slate-300">
              <li>
                <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-3 break-all transition-colors hover:text-white">
                  <Mail className="size-4 shrink-0 text-slate-400" aria-hidden />
                  {personal.email}
                </a>
              </li>
              {personal.phone && (
                <li>
                  <a
                    href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <Phone className="size-4 shrink-0 text-slate-400" aria-hidden />
                    {personal.phone}
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-slate-400" aria-hidden />
                {personal.location}
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row">
          <p className="text-center sm:text-left">
            © {currentYear} {personal.name}. {footer.note}
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 font-medium transition-colors hover:text-white">
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-white/40">
              <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>

      <div aria-hidden className="h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
    </footer>
  )
}
