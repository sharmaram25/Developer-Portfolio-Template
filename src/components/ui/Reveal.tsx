import { motion, type HTMLMotionProps, type Variants } from 'framer-motion'
import { easeOutExpo, fadeInUp, revealViewport } from '../../utils/animations'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
}

const withDelay = (delay: number): Variants => ({
  hidden: fadeInUp.hidden,
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo, delay } },
})

/** Fades and lifts its children into view the first time they scroll on screen. */
export default function Reveal({ delay = 0, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={delay ? withDelay(delay) : fadeInUp}
      {...props}
    >
      {children}
    </motion.div>
  )
}
