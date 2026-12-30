import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { PROJECTS, WORK_FILTERS, VIDEOS, CLIENTS, IMAGES } from '../data'

/* ── Project detail modal ── */
function Modal({ proj, onClose }) {
  if (!proj) return null
  return (
    <AnimatePresence>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
        onClick={onClose}
        style={{position:'fixed',inset:0,background:'rgba(0,0,0,.85)',zIndex:600,display:'flex',alignItems:'center',justifyContent:'center',padding:'20px',backdropFilter:'blur(4px)'}}>
        <motion.div initial={{opacity:0,y:28,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}}
          transition={{duration:.38,ease:[.16,1,.3,1]}}
          onClick={e=>e.stopPropagation()}
          style={{background:'#fff',maxWidth:860,width:'100%',maxHeight:'88vh',overflowY:'auto',position:'relative'}}>
          <div style={{background:'#0a0a0a',padding:'clamp(20px,4vw,32px)',position:'relative'}}>
            <button onClick={onClose} style={{position:'absolute',top:14,right:14,width:36,height:36,background:'rgba(255,255,255,.12)',border:'none',color:'#fff',fontSize:'.9rem',display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
            <span className="badge" style={{marginBottom:12,display:'inline-block'}}>{proj.catLabel}</span>
            <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3vw,2rem)',fontWeight:900,color:'#fff',textTransform:'uppercase',lineHeight:1,marginBottom:4}}>{proj.title}</h3>
            <div style={{fontSize:'.72rem',color:'rgba(255,255,255,.4)'}}>{proj.services}</div>
          </div>
          <img src={proj.imgLarge} alt={proj.title} style={{width:'100%',height:'clamp(160px,28vw,280px)',objectFit:'cover'}} loading="lazy"/>
          <div style={{padding:'clamp(20px,4vw,32px)'}}>
            <div style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#004080',marginBottom:6,display:'flex',alignItems:'center',gap:8}}><span style={{width:16,height:2,background:'#004080',display:'inline-block'}}/>The Challenge</div>
            <p style={{fontSize:'.85rem',color:'#606062',lineHeight:1.8,marginBottom:20}}>{proj.challenge}</p>
            <div style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#606062',marginBottom:6,display:'flex',alignItems:'center',gap:8}}><span style={{width:16,height:2,background:'#e0e6ed',display:'inline-block'}}/>Our Approach</div>
            <p style={{fontSize:'.85rem',color:'#606062',lineHeight:1.8,marginBottom:20}}>{proj.approach}</p>
            <div className="rfd-results-grid" style={{background:'#e8f0f8',border:'1px solid #c0d8f0',padding:'clamp(12px,3vw,16px)',marginBottom:20}}>
              {proj.results.map((r,i)=>(
                <div key={i} style={{textAlign:'center',borderLeft:i>0?'1px solid #c0d8f0':'none'}}>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3vw,1.8rem)',fontWeight:900,color:'#004080',lineHeight:1}}>{r.n}</div>
                  <div style={{fontSize:'.6rem',fontWeight:600,letterSpacing:'1px',textTransform:'uppercase',color:'#606062',marginTop:3}}>{r.l}</div>
                </div>
              ))}
            </div>
            <MagneticButton><Link to="/book" onClick={onClose} className="btn btn--primary" style={{fontSize:'.72rem'}}>Start a Project Like This →</Link></MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('all')
  const [hover, setHover]   = useState(null)
  const [modal, setModal]   = useState(null)

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter || p.cat.includes(filter))

  return (
    <>
      {/* Page hero */}
      <section className="page-hero"
        style={{backgroundImage:`url(${IMAGES.aboutOffice})`,backgroundSize:'cover',backgroundPosition:'center'}}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:.3}}>Portfolio & Case Studies</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.5,ease:[.16,1,.3,1]}}>WORK THAT<br/><em>WINS</em> MARKETS.</motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.75}}>Campaigns built on insight. Brands built to last.</motion.p>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section style={{padding:'clamp(48px,6vw,80px) 0',background:'#fff'}}>
        <div className="container">
          {/* Filter pills — flex wrap, responsive */}
          <ScrollReveal variant="up">
            <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:'clamp(28px,4vw,44px)',alignItems:'center'}}>
              <span style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#b0b8c4',marginRight:4,flexShrink:0}}>Filter:</span>
              {WORK_FILTERS.map(f=>(
                <motion.button key={f.value} onClick={()=>setFilter(f.value)}
                  style={{padding:'8px 14px',border:`1.5px solid ${filter===f.value?'#004080':'#e0e6ed'}`,background:filter===f.value?'#004080':'transparent',color:filter===f.value?'#fff':'#606062',fontFamily:"'Inter',sans-serif",fontSize:'.7rem',fontWeight:600,letterSpacing:'.5px',textTransform:'uppercase'}}
                  whileHover={{scale:1.02}} whileTap={{scale:.98}}>
                  {f.label}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Gallery — plain div, CSS controls columns, NO LayoutGroup interference */}
          <div className="rfd-work-gallery">
            {filtered.map((proj,i) => (
              <motion.div key={proj.id}
                initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}}
                transition={{duration:.35,delay:i*.04}}
                style={{position:'relative',overflow:'hidden',cursor:'pointer',aspectRatio:'4/3'}}
                onClick={()=>setModal(proj)}
                onHoverStart={()=>setHover(proj.id)} onHoverEnd={()=>setHover(null)}>
                <motion.img src={proj.img} alt={proj.title} loading="lazy"
                  style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}
                  animate={{scale:hover===proj.id?1.07:1}} transition={{duration:.5}}/>
                <motion.div
                  style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,16,48,.95) 0%,rgba(0,64,128,.5) 50%,transparent 100%)',display:'flex',flexDirection:'column',justifyContent:'flex-end',padding:'clamp(12px,2.5vw,20px)'}}
                  initial={{opacity:0}} animate={{opacity:hover===proj.id?1:0}} transition={{duration:.3}}>
                  <span className="badge" style={{alignSelf:'flex-start',marginBottom:8,fontSize:'.56rem'}}>{proj.catLabel}</span>
                  <h4 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,2vw,1.1rem)',fontWeight:800,color:'#fff',textTransform:'uppercase',lineHeight:1.15,marginBottom:4}}>{proj.title}</h4>
                  <p style={{fontSize:'.68rem',color:'rgba(255,255,255,.55)',marginBottom:10}}>{proj.services}</p>
                  <span style={{fontSize:'.65rem',fontWeight:700,letterSpacing:'1px',textTransform:'uppercase',color:'#fff',borderBottom:'1px solid rgba(255,255,255,.35)',paddingBottom:2,alignSelf:'flex-start'}}>View Case Study →</span>
                </motion.div>
                {/* Always-visible category badge */}
                <span className="badge" style={{position:'absolute',top:12,left:12,fontSize:'.56rem',opacity:hover===proj.id?0:1,transition:'opacity .3s'}}>{proj.catLabel}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section style={{padding:'clamp(56px,8vw,88px) 0',background:'#f4f7fb'}}>
        <div className="container">
          <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:14,display:'flex'}}>Deep Dives</span></ScrollReveal>
          <ScrollReveal variant="up" delay={.08}><h2 className="section-h2" style={{marginBottom:8}}>FEATURED<br/><em>CASE STUDIES.</em></h2></ScrollReveal>
          <ScrollReveal variant="up" delay={.15}><p className="section-sub" style={{marginBottom:'clamp(32px,5vw,52px)'}}>The full story behind three of our most impactful engagements.</p></ScrollReveal>

          {PROJECTS.slice(0,3).map((proj,i)=>(
            <ScrollReveal key={proj.id} variant={i%2===0?'left':'right'} delay={.1}>
              {/* CSS class controls 2-col vs 1-col — no inline gridTemplateColumns */}
              <div className="rfd-case-grid" style={{marginBottom:3}}>
                <div style={{overflow:'hidden',order:i%2===0?1:2}}>
                  <motion.img src={proj.imgLarge} alt={proj.title} loading="lazy"
                    style={{width:'100%',height:'100%',objectFit:'cover',minHeight:'clamp(200px,30vw,380px)'}}
                    whileHover={{scale:1.03}} transition={{duration:.5}}/>
                </div>
                <div style={{padding:'clamp(24px,4vw,48px) clamp(20px,4vw,44px)',display:'flex',flexDirection:'column',justifyContent:'center',order:i%2===0?2:1}}>
                  <span className="badge" style={{alignSelf:'flex-start',marginBottom:14}}>{proj.catLabel}</span>
                  <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3vw,1.8rem)',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',lineHeight:1,marginBottom:18}}>{proj.title}</h3>
                  <div style={{borderLeft:'3px solid #004080',paddingLeft:14,marginBottom:16}}>
                    <div style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#004080',marginBottom:4}}>The Challenge</div>
                    <p style={{fontSize:'.82rem',color:'#606062',lineHeight:1.75}}>{proj.challenge}</p>
                  </div>
                  <div className="rfd-results-grid" style={{background:'#e8f0f8',border:'1px solid #c0d8f0',padding:'clamp(10px,2.5vw,16px)',marginBottom:18}}>
                    {proj.results.map((r,ri)=>(
                      <div key={ri} style={{textAlign:'center',borderLeft:ri>0?'1px solid #c0d8f0':'none'}}>
                        <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.2rem,2.5vw,1.6rem)',fontWeight:900,color:'#004080',lineHeight:1}}>{r.n}</div>
                        <div style={{fontSize:'.6rem',fontWeight:600,letterSpacing:'1px',textTransform:'uppercase',color:'#606062',marginTop:2}}>{r.l}</div>
                      </div>
                    ))}
                  </div>
                  <MagneticButton style={{alignSelf:'flex-start'}}>
                    <button onClick={()=>setModal(proj)} className="btn btn--primary" style={{fontSize:'.72rem'}}>Read Full Case Study →</button>
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Video Reel */}
      <section style={{padding:'clamp(56px,8vw,88px) 0',background:'#0a0a0a',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,64,128,.12) 0%,transparent 60%)',pointerEvents:'none'}}/>
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:24,marginBottom:'clamp(28px,4vw,44px)',flexWrap:'wrap'}}>
            <div>
              <ScrollReveal variant="up"><span className="eyebrow eyebrow--light" style={{marginBottom:10,display:'flex'}}>Video Reel</span></ScrollReveal>
              <ScrollReveal variant="up" delay={.1}><h2 className="section-h2 section-h2--light">SEE THE WORK<br/><em>IN MOTION.</em></h2></ScrollReveal>
            </div>
          </div>
          {/* CSS class controls 3→2→1 col */}
          <div className="rfd-video-grid">
            {VIDEOS.map((v,i)=>(
              <motion.div key={i} style={{position:'relative',overflow:'hidden',cursor:'pointer',gridRow:i===0?'span 2':undefined,aspectRatio:i===0?undefined:'16/9'}} whileHover={{opacity:.9}}
                onClick={()=>alert('Connect real video URLs — use a lightbox like fslightbox-react')}>
                <motion.img src={v.thumb} alt={v.title} loading="lazy"
                  style={{width:'100%',height:i===0?'100%':'auto',objectFit:'cover',display:'block',minHeight:i===0?'clamp(240px,40vw,420px)':'auto',opacity:.6}}
                  whileHover={{scale:1.04}} transition={{duration:.5}}/>
                <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <motion.div style={{width:i===0?66:44,height:i===0?66:44,borderRadius:'50%',background:'rgba(0,64,128,.9)',border:'2px solid rgba(255,255,255,.3)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:i===0?'1.3rem':'.9rem'}} whileHover={{scale:1.12}}>▶</motion.div>
                </div>
                <div style={{position:'absolute',bottom:0,left:0,right:0,padding:i===0?'clamp(14px,3vw,24px)':'clamp(10px,2vw,14px)'}}>
                  {i===0&&<div style={{fontSize:'.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,.5)',marginBottom:5}}>{v.label}</div>}
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:i===0?'clamp(1rem,2.5vw,1.3rem)':'clamp(.85rem,1.8vw,.95rem)',fontWeight:800,color:'#fff',textTransform:'uppercase'}}>{v.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section style={{padding:'clamp(48px,6vw,72px) 0',background:'#f4f7fb'}}>
        <div className="container">
          <ScrollReveal variant="up"><div style={{textAlign:'center',fontSize:'.6rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'#b0b8c4',marginBottom:28}}>Clients We've Served</div></ScrollReveal>
    <StaggerContainer stagger={.05} className="rfd-partner-grid">
            {CLIENTS.map(c=>(
              <StaggerItem key={c.id} variant="scale">
                <motion.a
                  href={c.url !== '#' ? c.url : undefined}
                  target={c.url !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  title={c.name}
                  style={{background:'#fff',padding:'clamp(14px,2.5vw,28px) clamp(14px,2.5vw,28px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:90,gap:8,textDecoration:'none'}}
                  whileHover={{background:'#e8f0f8',y:-3,boxShadow:'0 8px 24px rgba(0,64,128,.08)'}}>
                  {c.logo
                    ? <img src={c.logo} alt={c.name} loading="lazy"
                        style={{maxHeight:44,maxWidth:'120px',objectFit:'contain',filter:'grayscale(100%)',opacity:.55,transition:'filter .35s,opacity .35s'}}
                        onMouseOver={e=>{e.currentTarget.style.filter='none';e.currentTarget.style.opacity='1'}}
                        onMouseOut={e=>{e.currentTarget.style.filter='grayscale(100%)';e.currentTarget.style.opacity='.55'}}/>
                    : <>
                        <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,2vw,1.1rem)',fontWeight:800,color:'#b0b8c4',textTransform:'uppercase',letterSpacing:'1px',textAlign:'center'}}>{c.name}</div>
                        <div style={{fontSize:'.58rem',color:'#d0d8e4',textAlign:'center',letterSpacing:'.5px'}}>Logo coming soon</div>
                      </>
                  }
                </motion.a>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <p style={{textAlign:'center',fontSize:'.72rem',color:'#b0b8c4',fontStyle:'italic',marginTop:16}}>Add client logos to <code style={{background:'#f4f7fb',padding:'1px 6px'}}>src/data/index.js</code> → CLIENTS array</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>YOUR BRAND<br/>DESERVES TO BE <em>NEXT.</em></h2></ScrollReveal>
          <ScrollReveal variant="up" delay={.1}><p>Let's build something that belongs in this portfolio.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={.2}>
            <div className="cta-band__btns">
              <MagneticButton><Link to="/book" className="btn btn--white">Book a Free Consultation</Link></MagneticButton>
              <MagneticButton><Link to="/contact" className="btn btn--outline-white">Send a Brief</Link></MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Modal proj={modal} onClose={()=>setModal(null)}/>
    </>
  )
}
