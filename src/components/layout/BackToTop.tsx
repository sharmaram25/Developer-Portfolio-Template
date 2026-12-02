import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrolled } from '../../hooks/useScroll'

/** Floating button that appears once the visitor has scrolled well past the hero. */
export default function BackToTop() {
  const visible = useScrolled(900)

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-white/10 bg-slate-900/85 text-white shadow-[0_10px_30px_-8px_rgb(2_6_23/0.6)] backdrop-blur-md transition-colors hover:bg-slate-800 sm:bottom-8 sm:right-8"
        >
          <ArrowUp className="size-5" aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
