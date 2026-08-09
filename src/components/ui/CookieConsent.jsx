import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('rfd-cookie-consent')
    if (!consent) setTimeout(() => setShow(true), 2000)
  }, [])

  const accept = () => {
    localStorage.setItem('rfd-cookie-consent', 'accepted')
    setShow(false)
    // Enable analytics here if needed
  }

  const decline = () => {
    localStorage.setItem('rfd-cookie-consent', 'declined')
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y:'100%', opacity:0 }}
          animate={{ y:0, opacity:1 }}
          exit={{ y:'100%', opacity:0 }}
          transition={{ duration:.4, ease:[.16,1,.3,1] }}
          className="rfd-cookie"
          role="dialog"
          aria-label="Cookie consent"
          style={{ zIndex:1001 }} // above mobile bar (900) and chat (800)
        >
          <p>
            We use cookies to enhance your experience on <strong style={{color:'#fff'}}>rufadem.com</strong>.
            By continuing to use our site, you agree to our use of cookies.{' '}
            <Link to="/privacy" onClick={decline} style={{color:'#7bb3e8',fontWeight:600,textDecoration:'underline'}}>
              Privacy Policy
            </Link>
          </p>
          <div className="rfd-cookie-btns">
            <motion.button
              onClick={decline}
              whileHover={{background:'rgba(255,255,255,.1)'}}
              style={{background:'transparent',border:'1px solid rgba(255,255,255,.25)',color:'rgba(255,255,255,.65)',padding:'7px 16px',fontSize:'.72rem',fontWeight:600,letterSpacing:'.5px',textTransform:'uppercase'}}>
              Decline
            </motion.button>
            <motion.button
              onClick={accept}
              whileHover={{background:'#002f60'}}
              style={{background:'#004080',border:'1px solid #004080',color:'#fff',padding:'7px 18px',fontSize:'.72rem',fontWeight:700,letterSpacing:'.5px',textTransform:'uppercase'}}>
              Accept Cookies
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
