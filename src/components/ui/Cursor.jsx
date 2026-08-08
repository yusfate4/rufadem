import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const cursorRef = useRef(null)
  const ringRef   = useRef(null)

  // Raw mouse position
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot follows instantly
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50 })
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50 })

  // Ring follows with lag — gives the trailing feel
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 28 })
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 28 })

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onEnter = (e) => {
      const el = e.target.closest('a, button, [data-cursor="hover"], .work-item, .team-card, .service-card-inner')
      if (el) {
        cursorRef.current?.classList.add('cursor--hover')
        ringRef.current?.classList.add('ring--hover')
      }
    }

    const onLeave = () => {
      cursorRef.current?.classList.remove('cursor--hover')
      ringRef.current?.classList.remove('ring--hover')
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
    }
  }, [mouseX, mouseY])

  return (
    <>
      {/* The dot */}
      <motion.div
        ref={cursorRef}
        className="custom-cursor__dot"
        style={{ x: dotX, y: dotY }}
      />
      {/* The trailing ring */}
      <motion.div
        ref={ringRef}
        className="custom-cursor__ring"
        style={{ x: ringX, y: ringY }}
      />

      <style>{`
        .custom-cursor__dot,
        .custom-cursor__ring {
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          z-index: 9999;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          will-change: transform;
        }
        .custom-cursor__dot {
          width: 10px;
          height: 10px;
          background: #004080;
          transition: width .25s, height .25s, background .25s;
        }
        .custom-cursor__ring {
          width: 38px;
          height: 38px;
          border: 1.5px solid rgba(0, 64, 128, 0.45);
          transition: width .25s, height .25s, border-color .25s;
        }
        .cursor--hover {
          width: 48px !important;
          height: 48px !important;
          background: rgba(0, 64, 128, 0.15) !important;
          border: 1.5px solid #004080 !important;
        }
        .ring--hover {
          width: 60px !important;
          height: 60px !important;
          border-color: rgba(0, 64, 128, 0.25) !important;
          opacity: 0;
        }
        @media (hover: none), (pointer: coarse) {
          .custom-cursor__dot,
          .custom-cursor__ring { display: none; }
        }
      `}</style>
    </>
  )
}
