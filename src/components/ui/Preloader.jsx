import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
          style={{
            position: 'fixed', inset: 0, background: '#0a0a0a',
            zIndex: 9999, display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: 'column', gap: 20,
          }}
        >
          {/* Logo text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '2.8rem', fontWeight: 900,
              color: '#fff', letterSpacing: '4px', textTransform: 'uppercase',
            }}
          >
            RUFA<span style={{ color: '#1a5799' }}>DEM</span>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.75rem', fontWeight: 400, fontStyle: 'italic',
              color: 'rgba(255,255,255,0.3)', letterSpacing: '1px',
            }}
          >
            ...build your dream to taste of no comparison
          </motion.div>

          {/* Progress bar */}
          <motion.div
            style={{
              width: 120, height: 2,
              background: 'rgba(255,255,255,0.08)', overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ height: '100%', background: '#004080' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
