import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, LOGOS, CONTACT } from '../../data'
import MagneticButton from '../ui/MagneticButton'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      {/* Topbar — hidden on mobile via CSS */}
      <div className="topbar-strip" style={S.topbar}>
        <div style={S.topbarLeft}>
          {CONTACT.phones.map(p => (
            <a key={p} href={`tel:${p.replace(/\s/g,'')}`} style={S.topbarLink}>{p}</a>
          ))}
          <span style={S.sep}>|</span>
          <a href={`mailto:${CONTACT.email}`} style={S.topbarLink}>{CONTACT.email}</a>
        </div>
        <div style={S.topbarRight}>...build your dream to taste of no comparison</div>
      </div>

      {/* Sticky nav */}
      <motion.nav style={S.nav}
        animate={{ boxShadow: scrolled ? '0 4px 32px rgba(0,64,128,0.14)' : '0 1px 0 #e0e6ed' }}>
        <div className="nav-inner" style={S.navInner}>

          {/* Logo */}
          <Link to="/" onClick={close} style={{ display:'flex', alignItems:'center', flexShrink:0 }}>
            <motion.img src={LOGOS.main} alt="RUFADEM" style={{ height:44, width:'auto' }}
              whileHover={{ scale:1.04 }} transition={{ duration:0.2 }}/>
          </Link>

          {/* Desktop links */}
          <ul className="nav-desktop-links" style={S.navLinks}>
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink to={path} style={({ isActive }) => ({
                  ...S.navLink,
                  color: isActive ? '#004080' : '#0a0a0a',
                  fontWeight: isActive ? 600 : 500,
                  background: isActive ? '#e8f0f8' : 'transparent',
                })}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
            <MagneticButton>
              <Link to="/book" className="nav-cta-btn" style={S.ctaBtn}>📅 Book Consultation</Link>
            </MagneticButton>

            {/* Hamburger — visible on mobile via CSS */}
            <button
              className="hamburger-btn"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              style={{
                ...S.hamburger,
                /* Keep ABOVE mobile menu overlay (z-index 249) */
                zIndex: 300,
                position: 'relative',
              }}
            >
              <motion.span style={S.line}
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
                transition={{ duration: 0.3 }}/>
              <motion.span style={S.line}
                animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.3 }}/>
              <motion.span style={S.line}
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
                transition={{ duration: 0.3 }}/>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── MOBILE FULLSCREEN MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position:'fixed', inset:0, zIndex:249, display:'flex', flexDirection:'column' }}
          >
            {/* White background slides down */}
            <motion.div
              initial={{ scaleY:0, transformOrigin:'top' }}
              animate={{ scaleY:1 }}
              exit={{ scaleY:0, transformOrigin:'top' }}
              transition={{ duration:0.4, ease:[0.16,1,0.3,1] }}
              style={{ position:'absolute', inset:0, background:'#fff', zIndex:0 }}
            />

            {/* Content */}
            <div style={S.menuContent}>
              {/* ── CLOSE BUTTON (top-right, explicit) ── */}
              <motion.button
                onClick={close}
                initial={{ opacity:0, rotate:-90 }}
                animate={{ opacity:1, rotate:0 }}
                exit={{ opacity:0 }}
                transition={{ delay:0.25, duration:0.3 }}
                style={S.closeBtn}
                aria-label="Close menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </motion.button>

              {/* Nav label */}
              <motion.div
                initial={{ opacity:0 }} animate={{ opacity:1 }}
                transition={{ delay:0.15 }}
                style={{ fontSize:'0.58rem', fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:'#b0b8c4', marginBottom:8 }}>
                Navigation
              </motion.div>

              {/* Links */}
              {NAV_LINKS.map(({ label, path }, i) => (
                <motion.div key={path}
                  initial={{ opacity:0, x:-28 }} animate={{ opacity:1, x:0 }}
                  exit={{ opacity:0 }}
                  transition={{ delay:0.08 + i*0.06, duration:0.36 }}>
                  <Link to={path} onClick={close} style={S.mobileLink}>{label}</Link>
                </motion.div>
              ))}

              {/* CTA */}
              <motion.div
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ delay:0.45, duration:0.36 }}>
                <Link to="/book" onClick={close} style={S.mobileCta}>
                  📅 Book a Free Consultation
                </Link>
              </motion.div>

              {/* Contact info */}
              <motion.div
                initial={{ opacity:0 }} animate={{ opacity:1 }}
                transition={{ delay:0.55 }}
                style={{ marginTop:24, display:'flex', flexDirection:'column', gap:6 }}>
                {CONTACT.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g,'')}`}
                    style={{ fontSize:'0.88rem', color:'#004080', fontWeight:600, display:'flex', alignItems:'center', gap:8 }}>
                    📞 {p}
                  </a>
                ))}
                <a href={`mailto:${CONTACT.email}`} style={{ fontSize:'0.82rem', color:'#606062' }}>
                  ✉️ {CONTACT.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const S = {
  topbar:{ background:'#004080', padding:'6px 48px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:4 },
  topbarLeft:{ display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' },
  topbarLink:{ color:'rgba(255,255,255,0.65)', fontSize:'0.7rem', textDecoration:'none' },
  sep:{ color:'rgba(255,255,255,0.2)' },
  topbarRight:{ fontSize:'0.6rem', fontFamily:"'Barlow Condensed',sans-serif", fontStyle:'italic', color:'rgba(255,255,255,0.35)' },
  nav:{ background:'#fff', position:'sticky', top:0, zIndex:200 },
  navInner:{ maxWidth:1240, margin:'0 auto', padding:'0 48px', height:72, display:'flex', alignItems:'center', justifyContent:'space-between', gap:20 },
  navLinks:{ display:'flex', alignItems:'center', gap:2, listStyle:'none', margin:0, padding:0, flex:1, justifyContent:'center' },
  navLink:{ display:'block', padding:'8px 13px', fontSize:'0.82rem', letterSpacing:'0.2px', textDecoration:'none', borderRadius:4, transition:'color .18s,background .18s', whiteSpace:'nowrap' },
  ctaBtn:{ background:'#004080', color:'#fff', padding:'10px 16px', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.8px', textTransform:'uppercase', display:'inline-block', textDecoration:'none', whiteSpace:'nowrap' },
  hamburger:{ display:'none', flexDirection:'column', gap:5, background:'none', border:'none', padding:8, cursor:'none' },
  line:{ display:'block', width:24, height:2.5, background:'#0a0a0a', borderRadius:2, flexShrink:0 },
  /* Mobile menu */
  menuContent:{ position:'relative', zIndex:1, flex:1, padding:'24px 32px 48px', display:'flex', flexDirection:'column', justifyContent:'center', overflowY:'auto' },
  closeBtn:{
    position:'absolute', top:16, right:16,
    width:44, height:44,
    background:'#004080', color:'#fff', border:'none',
    display:'flex', alignItems:'center', justifyContent:'center',
    borderRadius:0, cursor:'none', zIndex:10,
  },
  mobileLink:{ display:'block', padding:'14px 0', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'2.4rem', fontWeight:800, color:'#0a0a0a', textTransform:'uppercase', letterSpacing:'1px', borderBottom:'1px solid #e0e6ed', textDecoration:'none' },
  mobileCta:{ display:'block', background:'#004080', color:'#fff', padding:'17px 28px', marginTop:24, textAlign:'center', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'1.2rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'1px', textDecoration:'none' },
}
