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

  return (
    <>
      {/* Topbar */}
      <div style={S.topbar} className="topbar-strip">
        <div style={S.topbarLeft}>
          {CONTACT.phones.map(p => (
            <a key={p} href={`tel:${p.replace(/\s/g,'')}`} style={S.topbarLink}>{p}</a>
          ))}
          <span style={S.topbarSep}>|</span>
          <a href={`mailto:${CONTACT.email}`} style={S.topbarLink}>{CONTACT.email}</a>
        </div>
        <div style={S.topbarRight}>...build your dream to taste of no comparison</div>
      </div>

      {/* Main nav */}
      <motion.nav
        style={S.nav}
        animate={{ boxShadow: scrolled ? '0 4px 32px rgba(0,64,128,0.12)' : '0 1px 0 #e0e6ed' }}>
        <div style={S.navInner}>
          {/* Logo → links to home */}
          <Link to="/" style={S.logo} onClick={() => setMenuOpen(false)}>
            <motion.img src={LOGOS.main} alt="RUFADEM Communications"
              style={{ height: 46, width: 'auto' }}
              whileHover={{ scale: 1.04 }} transition={{ duration: 0.22 }}/>
          </Link>

          {/* Desktop links — "Home" is intentionally omitted, logo handles it */}
          <ul style={S.navLinks} className="nav-desktop-links">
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

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <MagneticButton>
              <Link to="/book" style={S.ctaBtn} className="nav-cta-btn">
                📅 Book Consultation
              </Link>
            </MagneticButton>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(v => !v)} style={S.hamburger}
              className="hamburger-btn" aria-label="Toggle menu">
              <motion.span style={S.line} animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}/>
              <motion.span style={S.line} animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}/>
              <motion.span style={S.line} animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}/>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{ position: 'fixed', inset: 0, zIndex: 249, display: 'flex', flexDirection: 'column' }}>
            <motion.div initial={{ scaleY: 0, transformOrigin: 'top' }} animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, transformOrigin: 'top' }} transition={{ duration: 0.4, ease: [0.16,1,0.3,1] }}
              style={{ position: 'absolute', inset: 0, background: '#fff', zIndex: 0 }}/>
            <div style={S.mobileContent}>
              <div style={{ marginBottom: 8, fontSize: '0.58rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#b0b8c4' }}>Navigation</div>
              {NAV_LINKS.map(({ label, path }, i) => (
                <motion.div key={path} initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }} transition={{ delay: 0.08 + i * 0.06, duration: 0.36 }}>
                  <Link to={path} style={S.mobileLink} onClick={() => setMenuOpen(false)}>{label}</Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.36 }}>
                <Link to="/book" style={S.mobileCta} onClick={() => setMenuOpen(false)}>
                  📅 Book a Free Consultation
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
                style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {CONTACT.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g,'')}`}
                    style={{ fontSize: '0.88rem', color: '#004080', fontWeight: 600 }}>📞 {p}</a>
                ))}
                <a href={`mailto:${CONTACT.email}`} style={{ fontSize: '0.82rem', color: '#606062' }}>{CONTACT.email}</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const S = {
  topbar:{ background:'#004080', padding:'6px 48px', display:'flex', alignItems:'center', justifyContent:'space-between' },
  topbarLeft:{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' },
  topbarLink:{ color:'rgba(255,255,255,0.65)', fontSize:'0.7rem', textDecoration:'none' },
  topbarSep:{ color:'rgba(255,255,255,0.2)' },
  topbarRight:{ fontSize:'0.6rem', fontFamily:"'Barlow Condensed',sans-serif", fontStyle:'italic', color:'rgba(255,255,255,0.35)', letterSpacing:'0.5px' },
  nav:{ background:'#fff', position:'sticky', top:0, zIndex:200, transition:'box-shadow .3s' },
  navInner:{ maxWidth:1240, margin:'0 auto', padding:'0 48px', height:76, display:'flex', alignItems:'center', justifyContent:'space-between', gap:24 },
  logo:{ display:'flex', alignItems:'center', flexShrink:0 },
  navLinks:{ display:'flex', alignItems:'center', gap:2, listStyle:'none', margin:0, padding:0, flex:1, justifyContent:'center' },
  navLink:{ display:'block', padding:'8px 14px', fontSize:'0.82rem', letterSpacing:'0.2px', textDecoration:'none', borderRadius:4, transition:'color .18s,background .18s' },
  ctaBtn:{ background:'#004080', color:'#fff', padding:'11px 18px', fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.8px', textTransform:'uppercase', display:'inline-block', textDecoration:'none', whiteSpace:'nowrap' },
  hamburger:{ display:'none', flexDirection:'column', gap:5, background:'none', border:'none', padding:8, zIndex:300 },
  line:{ display:'block', width:24, height:2, background:'#0a0a0a', borderRadius:2 },
  mobileContent:{ position:'relative', zIndex:1, flex:1, display:'flex', flexDirection:'column', justifyContent:'center', padding:'80px 40px 60px' },
  mobileLink:{ display:'block', padding:'13px 0', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'2.4rem', fontWeight:800, color:'#0a0a0a', textTransform:'uppercase', letterSpacing:'1px', borderBottom:'1px solid #e0e6ed', textDecoration:'none' },
  mobileCta:{ display:'block', background:'#004080', color:'#fff', padding:'18px 28px', marginTop:24, textAlign:'center', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'1.2rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'1px', textDecoration:'none' },
}
