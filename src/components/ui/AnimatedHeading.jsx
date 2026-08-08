import { motion } from 'framer-motion'

/**
 * AnimatedHeading
 * Splits text into words and animates each word in sequence.
 * 
 * Usage:
 *   <AnimatedHeading as="h1" className="hero__h1" delay={1.8}>
 *     GET YOUR BRAND INTO HEADS
 *   </AnimatedHeading>
 */
export default function AnimatedHeading({
  children,
  as = 'h2',
  className,
  style,
  delay = 0,
  stagger = 0.06,
  duration = 0.8,
  ease = [0.16, 1, 0.3, 1],
}) {
  const Tag = as
  const text = typeof children === 'string' ? children : ''
  const lines = text.split('<br>')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }

  const wordVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration, ease },
    },
  }

  return (
    <Tag className={className} style={{ ...style, overflow: 'hidden' }}>
      <motion.span
        style={{ display: 'block' }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {lines.map((line, li) => (
          <span key={li} style={{ display: 'block' }}>
            {line.split(' ').map((word, wi) => (
              <span
                key={wi}
                style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
              >
                <motion.span
                  style={{ display: 'inline-block' }}
                  variants={wordVariants}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/**
 * CharReveal
 * Animates text character by character. Better for short, impactful phrases.
 */
export function CharReveal({ children, delay = 0, className, style }) {
  const chars = (typeof children === 'string' ? children : '').split('')

  return (
    <motion.span
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.03, delayChildren: delay } },
      }}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block' }}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}
