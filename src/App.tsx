import { MotionConfig } from 'framer-motion'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import BackToTop from './components/layout/BackToTop'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import { sectionEnabled } from './lib/sections'

/**
 * Page layout. All content lives in `src/data/portfolio.ts` —
 * sections without content (or with `enabled: false`) are skipped automatically.
 */
function App() {
  return (
    // Respect the visitor's "reduce motion" setting for every animation.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-slate-900 focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navigation />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        {sectionEnabled.about && <About />}
        {sectionEnabled.experience && <Experience />}
        {sectionEnabled.projects && <Projects />}
        {sectionEnabled.contact && <Contact />}
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}

export default App
