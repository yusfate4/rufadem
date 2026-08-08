import { motion } from 'framer-motion'

// ── Variant presets ──
const VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 44 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -56 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 56 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  // Clip reveal (for images)
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  },
}

// ── Stagger container ──
export const StaggerContainer = ({ children, delay = 0, stagger = 0.1, className, style }) => (
  <motion.div
    className={className}
    style={style}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
    }}
  >
    {children}
  </motion.div>
)

// ── Single animated element ──
export default function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.75,
  ease = [0.25, 0.1, 0.25, 1],
  className,
  style,
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={VARIANTS[variant] || VARIANTS.up}
      transition={{ duration, delay, ease }}
    >
      {children}
    </MotionTag>
  )
}

// ── Stagger child (used inside StaggerContainer) ──
export function StaggerItem({
  children,
  variant = 'up',
  duration = 0.7,
  ease = [0.25, 0.1, 0.25, 1],
  className,
  style,
}) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: VARIANTS[variant].hidden,
        visible: { ...VARIANTS[variant].visible, transition: { duration, ease } },
      }}
    >
      {children}
    </motion.div>
  )
}
