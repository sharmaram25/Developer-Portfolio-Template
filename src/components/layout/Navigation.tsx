import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { sectionLinks } from '../../lib/sections'
import { cn, linkProps, splitName } from '../../lib/utils'
import { useActiveSection, useScrolled } from '../../hooks/useScroll'
import { easeOutExpo } from '../../utils/animations'
import SocialLinks from '../ui/SocialLinks'

const sectionIds = sectionLinks.map((link) => link.id)

function Logo({ dark }: { dark: boolean }) {
  const [first, rest] = splitName(portfolio.personal.shortName ?? portfolio.personal.name)
  return (
    <a
      href="#home"
      className="min-w-0 truncate text-xl font-bold tracking-tight sm:text-2xl"
      title="Back to top"
    >
      <span className={cn('transition-colors duration-300', dark ? 'text-white' : 'text-slate-900')}>
        {first}
      </span>
      {/* Hidden space so screen readers say the name naturally ("Ram Sharma", not "RamSharma"). */}
      {rest && <span className="sr-only"> </span>}
      {rest && <span className={dark ? 'gradient-text' : 'gradient-text-deep'}>{rest}</span>}
    </a>
  )
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const isScrolled = useScrolled(24)
  const activeSection = useActiveSection(sectionIds)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Scroll progress bar — driven by motion values, no React re-renders.
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 })

  // Over the dark hero the bar is transparent with light text.
  const overDark = !isScrolled
  const cta = portfolio.navigation.cta

  // Mobile menu: lock page scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!isOpen) return
    const toggle = toggleRef.current
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      toggle?.focus({ preventScroll: true })
    }
  }, [isOpen])

  // Close the drawer first, then scroll once the scroll lock has been released.
  const navigateFromMenu = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false)
    if (!href.startsWith('#')) return
    event.preventDefault()
    window.setTimeout(() => {
      document.getElementById(href.slice(1))?.scrollIntoView()
      history.replaceState(null, '', href)
    }, 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: easeOutExpo }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
          isScrolled
            ? 'border-b border-slate-200/80 bg-white/80 shadow-[0_8px_30px_-12px_rgb(15_23_42/0.15)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Logo dark={overDark} />

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {sectionLinks.map((item) => {
              const active = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      active
                        ? overDark
                          ? 'text-white'
                          : 'text-primary-700'
                        : overDark
                          ? 'text-slate-200 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className={cn(
                          'absolute inset-0 -z-10 rounded-full',
                          overDark ? 'bg-white/10 ring-1 ring-inset ring-white/15' : 'bg-primary-50 ring-1 ring-inset ring-primary-100',
                        )}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            {cta && (
              <a
                {...linkProps(cta.href)}
                className={cn('btn btn-sm hidden md:inline-flex', overDark ? 'btn-outline-dark' : 'btn-primary shadow-none')}
              >
                {cta.label}
              </a>
            )}

            {/* Mobile menu button */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className={cn(
                'grid size-11 place-items-center rounded-full transition-colors md:hidden',
                overDark ? 'text-white hover:bg-white/10' : 'text-slate-800 hover:bg-slate-100',
              )}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="size-6" aria-hidden />
            </button>
          </div>
        </nav>

        {/* Scroll progress */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500"
        />
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-sm md:hidden"
              aria-hidden
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: easeOutExpo }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(22rem,88vw)] flex-col bg-white shadow-2xl md:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-100 px-6">
                <Logo dark={false} />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="grid size-11 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close menu"
                >
                  <X className="size-6" aria-hidden />
                </button>
              </div>

              <ul className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
                {sectionLinks.map((item, index) => {
                  const active = activeSection === item.id
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: easeOutExpo }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => navigateFromMenu(event, `#${item.id}`)}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors',
                          active ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900',
                        )}
                      >
                        {item.label}
                        {active && <span aria-hidden className="size-2 rounded-full bg-primary-600" />}
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="space-y-5 border-t border-slate-100 p-6">
                {cta && (
                  <a {...linkProps(cta.href)} onClick={(event) => navigateFromMenu(event, cta.href)} className="btn btn-md btn-primary w-full">
                    {cta.label}
                  </a>
                )}
                <SocialLinks tone="light" size="sm" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
