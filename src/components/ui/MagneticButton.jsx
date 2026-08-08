import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * MagneticButton
 * The button shifts toward the cursor when hovered — premium UX detail.
 * Wrap any button or link with this component.
 * 
 * Usage:
 *   <MagneticButton>
 *     <button className="btn btn--primary">Book Now</button>
 *   </MagneticButton>
 */
export default function MagneticButton({ children, strength = 0.35, className, style }) {
  const ref = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 280, damping: 22 })
  const springY = useSpring(y, { stiffness: 280, damping: 22 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * strength)
    y.set((e.clientY - centerY) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseMove}
      animate={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  )
}
