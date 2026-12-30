import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, LOGOS, CONTACT } from '../../data'
import MagneticButton from '../ui/MagneticButton'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive:true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      {/* Topbar — hidden on mobile via .rfd-topbar class */}
      <div className="rfd-topbar" style={{ background:'#004080', padding:'6px var(--g,48px)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:4 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
          {CONTACT.phones.map(p => (
            <a key={p} href={`tel:${p.replace(/\s/g,'')}`} style={{ color:'rgba(255,255,255,.65)', fontSize:'.7rem', textDecoration:'none' }}>{p}</a>
          ))}
          <span style={{ color:'rgba(255,255,255,.2)' }}>|</span>
          <a href={`mailto:${CONTACT.email}`} style={{ color:'rgba(255,255,255,.65)', fontSize:'.7rem', textDecoration:'none' }}>{CONTACT.email}</a>
        </div>
        <span style={{ fontSize:'.6rem', fontFamily:"'Barlow Condensed',sans-serif", fontStyle:'italic', color:'rgba(255,255,255,.35)' }}>
          ...build your dream to taste of no comparison
        </span>
      </div>

      {/* Sticky nav */}
      <motion.nav
        style={{ background:'#fff', position:'sticky', top:0, zIndex:500, borderBottom:'1px solid #e0e6ed' }}
        animate={{ boxShadow: scrolled ? '0 4px 24px rgba(0,64,128,0.13)' : 'none' }}
      >
        <div className="rfd-nav-inner">
          {/* Logo */}
          <Link to="/" onClick={close} style={{ display:'flex', alignItems:'center', flexShrink:0 }}>
            <img src={LOGOS.main} alt="RUFADEM Communications" style={{ height:42, width:'auto', display:'block' }} loading="eager"/>
          </Link>

          {/* Desktop nav — hidden via .rfd-nav-links at ≤900px */}
          <ul className="rfd-nav-links" style={{ listStyle:'none', alignItems:'center', gap:2, margin:0, padding:0, flex:1, justifyContent:'center' }}>
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink to={path} style={({ isActive }) => ({
                  display:'block', padding:'8px 13px',
                  fontSize:'.82rem', fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#004080' : '#0a0a0a',
                  background: isActive ? '#e8f0f8' : 'transparent',
                  borderRadius:4, textDecoration:'none',
                  transition:'color .18s,background .18s', whiteSpace:'nowrap',
                })}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
            {/* CTA button — hidden via .rfd-cta-btn at ≤900px */}
            <Link to="/book" className="rfd-cta-btn" style={{ background:'#004080', color:'#fff', padding:'10px 16px', fontSize:'.72rem', fontWeight:700, letterSpacing:'.8px', textTransform:'uppercase', textDecoration:'none', whiteSpace:'nowrap' }}>
              📅 Book Consultation
            </Link>

            {/* Hamburger — shown via .rfd-hamburger at ≤900px
                CRITICAL: NO display property in inline style — CSS class controls visibility */}
            <button
              className="rfd-hamburger"
              onClick={() => setOpen(v => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              style={{
                /* No display here — controlled by CSS class only */
                flexDirection:'column', gap:5, background:'none',
                border:'none', padding:8, zIndex:600,
              }}
            >
              <motion.span
                style={{ display:'block', width:24, height:2.5, background:'#004080', borderRadius:2 }}
                animate={{ rotate:open?45:0, y:open?7.5:0 }} transition={{ duration:.28 }}
              />
              <motion.span
                style={{ display:'block', width:24, height:2.5, background:'#004080', borderRadius:2 }}
                animate={{ opacity:open?0:1, scaleX:open?0:1 }} transition={{ duration:.28 }}
              />
              <motion.span
                style={{ display:'block', width:24, height:2.5, background:'#004080', borderRadius:2 }}
                animate={{ rotate:open?-45:0, y:open?-7.5:0 }} transition={{ duration:.28 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            transition={{ duration:.22 }}
            style={{ position:'fixed', inset:0, zIndex:499, display:'flex', flexDirection:'column' }}
          >
            <motion.div
              initial={{ scaleY:0, transformOrigin:'top' }}
              animate={{ scaleY:1 }}
              exit={{ scaleY:0, transformOrigin:'top' }}
              transition={{ duration:.38, ease:[.16,1,.3,1] }}
              style={{ position:'absolute', inset:0, background:'#fff', zIndex:0 }}
            />
            <div style={{ position:'relative', zIndex:1, padding:'24px var(--g,24px) 48px', display:'flex', flexDirection:'column', justifyContent:'center', flex:1, overflowY:'auto' }}>
              {/* Close X — navy square, always visible */}
              <motion.button
                onClick={close}
                initial={{ opacity:0, scale:.8 }} animate={{ opacity:1, scale:1 }}
                transition={{ delay:.22, duration:.25 }}
                style={{ position:'absolute', top:16, right:16, width:44, height:44, background:'#004080', border:'none', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', zIndex:10, fontSize:'1.1rem' }}
                aria-label="Close menu"
              >✕</motion.button>

              <div style={{ fontSize:'.55rem', fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:'#b0b8c4', marginBottom:10 }}>Navigation</div>

              {NAV_LINKS.map(({ label, path }, i) => (
                <motion.div key={path}
                  initial={{ opacity:0, x:-24 }} animate={{ opacity:1, x:0 }}
                  exit={{ opacity:0 }}
                  transition={{ delay:.07+i*.055, duration:.32 }}>
                  <Link to={path} onClick={close} style={{ display:'block', padding:'13px 0', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'clamp(1.8rem,8vw,2.4rem)', fontWeight:800, color:'#0a0a0a', textTransform:'uppercase', letterSpacing:'1px', borderBottom:'1px solid #e0e6ed', textDecoration:'none' }}>
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:.4, duration:.32 }}>
                <Link to="/book" onClick={close} style={{ display:'block', background:'#004080', color:'#fff', padding:'16px 24px', marginTop:20, textAlign:'center', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'clamp(1.1rem,5vw,1.2rem)', fontWeight:800, textTransform:'uppercase', letterSpacing:'1px', textDecoration:'none' }}>
                  📅 Book a Free Consultation
                </Link>
              </motion.div>

              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.5 }} style={{ marginTop:20, display:'flex', flexDirection:'column', gap:6 }}>
                {CONTACT.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g,'')}`} style={{ fontSize:'.9rem', color:'#004080', fontWeight:600, display:'flex', alignItems:'center', gap:8 }}>📞 {p}</a>
                ))}
                <a href={`mailto:${CONTACT.email}`} style={{ fontSize:'.82rem', color:'#606062' }}>✉️ {CONTACT.email}</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
