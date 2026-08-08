import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'

import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { PROJECTS, WORK_FILTERS, VIDEOS, PARTNERS } from '../data'

// ── Project modal ──
function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, backdropFilter: 'blur(4px)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{ background: '#fff', maxWidth: 860, width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}
        >
          {/* Header */}
          <div style={{ background: '#0a0a0a', padding: 32, position: 'relative' }}>
            <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', fontSize: '1.2rem', cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            <span style={{ display: 'inline-block', background: '#004080', color: '#fff', padding: '3px 10px', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 12 }}>{project.catLabel}</span>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '2rem', fontWeight: 900, color: '#fff', textTransform: 'uppercase', lineHeight: 1, marginBottom: 4 }}>{project.title}</h3>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>{project.services}</div>
          </div>
          <img src={project.imgLarge} alt={project.title} style={{ width: '100%', height: 280, objectFit: 'cover' }} loading="lazy" />
          <div style={{ padding: 32 }}>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#004080', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 16, height: 2, background: '#004080', display: 'inline-block' }} />
              The Challenge
            </div>
            <p style={{ fontSize: '0.85rem', color: '#606062', lineHeight: 1.8, marginBottom: 24 }}>{project.challenge}</p>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#606062', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 16, height: 2, background: '#e0e6ed', display: 'inline-block' }} />
              Our Approach
            </div>
            <p style={{ fontSize: '0.85rem', color: '#606062', lineHeight: 1.8, marginBottom: 24 }}>{project.approach}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, background: '#e8f0f8', border: '1px solid #c0d8f0', padding: 16, marginBottom: 24 }}>
              {project.results.map((r, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.8rem', fontWeight: 900, color: '#004080', lineHeight: 1 }}>{r.n}</div>
                  <div style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: '#606062', marginTop: 3 }}>{r.l}</div>
                </div>
              ))}
            </div>
            <MagneticButton>
              <Link to="/book" onClick={onClose} className="btn btn--primary" style={{ fontSize: '0.75rem' }}>
                Start a Project Like This →
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('all')
  const [active, setActive]   = useState(null)
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.cat.includes(filter))

  return (
    <>
      {/* Page hero */}
      <section className="page-hero" style={{ backgroundImage: `url(https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920)`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>Portfolio & Case Studies</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: [0.16,1,0.3,1] }}>
            WORK THAT<br /><em>WINS</em> MARKETS.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.75 }}>
            Campaigns built on insight. Brands built to last. Results that speak louder than any pitch deck.
          </motion.p>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div className="container">
          {/* Filter pills */}
          <ScrollReveal variant="up">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 44, alignItems: 'center' }}>
              <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#b0b8c4', marginRight: 8 }}>Filter:</span>
              {WORK_FILTERS.map((f) => (
                <motion.button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  style={{
                    padding: '8px 18px', border: `1.5px solid ${filter === f.value ? '#004080' : '#e0e6ed'}`,
                    background: filter === f.value ? '#004080' : 'transparent',
                    color: filter === f.value ? '#fff' : '#606062',
                    fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', fontWeight: 600,
                    letterSpacing: '0.5px', textTransform: 'uppercase', borderRadius: 2,
                    transition: 'all .2s',
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {f.label}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Gallery */}
          <LayoutGroup>
            <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, background: '#e0e6ed' }}>
              <AnimatePresence mode="popLayout">
                {filtered.map((proj) => (
                  <motion.div
                    key={proj.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                    style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', background: '#0a0a0a' }}
                    onClick={() => setSelected(proj)}
                    onHoverStart={() => setActive(proj.id)}
                    onHoverEnd={() => setActive(null)}
                  >
                    <motion.img
                      src={proj.img}
                      alt={proj.title}
                      loading="lazy"
                      style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block', opacity: 0.85 }}
                      animate={{ scale: active === proj.id ? 1.06 : 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,16,48,0.95) 0%, rgba(0,64,128,0.5) 50%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 20 }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: active === proj.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span style={{ background: '#004080', color: '#fff', padding: '2px 8px', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', alignSelf: 'flex-start', marginBottom: 8 }}>{proj.catLabel}</span>
                      <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.05rem', fontWeight: 800, color: '#fff', textTransform: 'uppercase', lineHeight: 1.15, marginBottom: 5 }}>{proj.title}</h4>
                      <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', marginBottom: 12 }}>{proj.services}</p>
                      <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 2, alignSelf: 'flex-start' }}>View Case Study →</span>
                    </motion.div>
                    {/* Always-visible minimal badge */}
                    <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,64,128,0.8)', color: '#fff', padding: '2px 8px', fontSize: '0.56rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', opacity: active === proj.id ? 0 : 1, transition: 'opacity .3s' }}>
                      {proj.catLabel}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>

      {/* Case studies */}
      <section style={{ padding: '88px 0', background: '#f4f7fb' }}>
        <div className="container">
          <ScrollReveal variant="up"><span className="eyebrow" style={{ marginBottom: 14, display: 'flex' }}>Deep Dives</span></ScrollReveal>
          <ScrollReveal variant="up" delay={0.08}><h2 className="section-h2" style={{ marginBottom: 8 }}>FEATURED<br /><em>CASE STUDIES.</em></h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.15}><p className="section-sub" style={{ marginBottom: 52 }}>The full story behind three of our most impactful engagements.</p></ScrollReveal>

          {PROJECTS.slice(0, 3).map((proj, i) => (
            <ScrollReveal key={proj.id} variant={i % 2 === 0 ? 'left' : 'right'} delay={0.1}>
              <motion.div
                style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr', gap: 0, marginBottom: 3, background: '#fff', border: '1px solid #e0e6ed' }}
                whileHover={{ boxShadow: '0 8px 40px rgba(0,64,128,0.08)' }}
              >
                {/* Image — alternates left/right */}
                {i % 2 === 0 && (
                  <div style={{ overflow: 'hidden' }}>
                    <motion.img src={proj.imgLarge} alt={proj.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: 380 }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.5 }} />
                  </div>
                )}
                <div style={{ padding: '48px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>{proj.catLabel}</span>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.8rem', fontWeight: 800, color: '#0a0a0a', textTransform: 'uppercase', lineHeight: 1, marginBottom: 20 }}>{proj.title}</h3>
                  <div style={{ borderLeft: '3px solid #004080', paddingLeft: 14, marginBottom: 16 }}>
                    <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#004080', marginBottom: 4 }}>The Challenge</div>
                    <p style={{ fontSize: '0.82rem', color: '#606062', lineHeight: 1.75 }}>{proj.challenge}</p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, padding: 16, background: '#e8f0f8', border: '1px solid #c0d8f0', marginBottom: 20 }}>
                    {proj.results.map((r, ri) => (
                      <div key={ri} style={{ textAlign: 'center', borderLeft: ri > 0 ? '1px solid #c0d8f0' : 'none' }}>
                        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '1.6rem', fontWeight: 900, color: '#004080', lineHeight: 1 }}>{r.n}</div>
                        <div style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: '#606062', marginTop: 3 }}>{r.l}</div>
                      </div>
                    ))}
                  </div>
                  <MagneticButton style={{ alignSelf: 'flex-start' }}>
                    <button onClick={() => setSelected(proj)} className="btn btn--primary" style={{ fontSize: '0.72rem' }}>Read Full Case Study →</button>
                  </MagneticButton>
                </div>
                {i % 2 !== 0 && (
                  <div style={{ overflow: 'hidden' }}>
                    <motion.img src={proj.imgLarge} alt={proj.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: 380 }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.5 }} />
                  </div>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Video Reel */}
      <section style={{ padding: '88px 0', background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,64,128,0.12) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 44, flexWrap: 'wrap' }}>
            <div>
              <ScrollReveal variant="up"><span className="eyebrow eyebrow--light" style={{ marginBottom: 12, display: 'flex' }}>Video Reel</span></ScrollReveal>
              <ScrollReveal variant="up" delay={0.1}><h2 className="section-h2 section-h2--light">SEE THE WORK<br /><em>IN MOTION.</em></h2></ScrollReveal>
            </div>
            <ScrollReveal variant="up" delay={0.15}><p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', maxWidth: 340, lineHeight: 1.8 }}>Behind every campaign is a story worth telling.</p></ScrollReveal>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 3 }}>
            {VIDEOS.map((v, i) => (
              <motion.div
                key={i}
                style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', gridRow: i === 0 ? 'span 2' : 'auto', background: '#111' }}
                whileHover={{ opacity: 0.9 }}
                onClick={() => alert(`Video player: ${v.title}\nReplace with real video URL and use a lightbox library like react-modal or fslightbox.`)}
              >
                <motion.img src={v.thumb} alt={v.title} loading="lazy" style={{ width: '100%', height: i === 0 ? '100%' : 210, objectFit: 'cover', display: 'block', minHeight: i === 0 ? 420 : 'auto', opacity: 0.6 }} whileHover={{ scale: 1.04 }} transition={{ duration: 0.5 }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <motion.div
                    style={{ width: i === 0 ? 70 : 44, height: i === 0 ? 70 : 44, borderRadius: '50%', background: 'rgba(0,64,128,0.9)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: i === 0 ? '1.4rem' : '0.9rem' }}
                    whileHover={{ scale: 1.12 }}
                  >▶</motion.div>
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: i === 0 ? '24px' : '14px' }}>
                  {i === 0 && <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>{v.label}</div>}
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: i === 0 ? '1.3rem' : '0.95rem', fontWeight: 800, color: '#fff', textTransform: 'uppercase' }}>{v.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section style={{ padding: '72px 0', background: '#f4f7fb' }}>
        <div className="container">
          <ScrollReveal variant="up"><div style={{ textAlign: 'center', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#b0b8c4', marginBottom: 28 }}>Brands That Trust RUFADEM</div></ScrollReveal>
          <StaggerContainer stagger={0.05} style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1, background: '#e0e6ed' }}>
            {PARTNERS.map((p) => (
              <StaggerItem key={p.id} variant="scale">
                <motion.div style={{ background: '#fff', padding: '28px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 90 }} whileHover={{ background: '#e8f0f8' }}>
                  <div style={{ width: 100, height: 36, background: '#e0e6ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.58rem', fontWeight: 700, color: '#b0b8c4', letterSpacing: '1px' }}>LOGO</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <p style={{ textAlign: 'center', fontSize: '0.72rem', color: '#b0b8c4', fontStyle: 'italic', marginTop: 20 }}>Replace placeholders with actual client/partner logos</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>YOUR BRAND<br />DESERVES TO BE <em>NEXT.</em></h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><p>Let's build something that belongs in this portfolio.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={0.2}>
            <div className="cta-band__btns">
              <MagneticButton><Link to="/book" className="btn btn--white">Book a Free Consultation</Link></MagneticButton>
              <MagneticButton><Link to="/contact" className="btn btn--outline-white">Send a Brief</Link></MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Project modal */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
