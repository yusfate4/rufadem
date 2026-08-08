import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { IMAGES, SERVICES, WHY_ITEMS, STATS, PROJECTS, TESTIMONIALS } from '../data'

// ── Hero ──
function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start','end start'] })
  const textY = useTransform(scrollYProgress, [0,1], ['0%','14%'])

  return (
    <section ref={heroRef} style={H.section}>
      {/* Video background */}
      <video autoPlay muted loop playsInline preload="auto"
        style={H.video}
        onError={e => { e.target.style.display='none' }}
      >
        <source src="/assets/video1.mp4" type="video/mp4"/>
      </video>
      {/* Fallback image */}
      <div style={{...H.bg, backgroundImage:`url(${IMAGES.hero})`}} />
      {/* Dark overlay */}
      <div style={H.overlay}/>
      {/* Ghost R */}
      <div style={H.watermark} aria-hidden="true">R</div>

      <motion.div style={{...H.inner, y:textY}}>
        {/* Top row */}
        <motion.div style={H.topRow}
          initial={{opacity:0,y:-16}} animate={{opacity:1,y:0}}
          transition={{duration:0.6,delay:2.0}}>
          <div style={H.tag}>Nigeria's Full-Service Communications Agency</div>
          <div style={H.loc}>Lagos — Nigeria</div>
        </motion.div>

        {/* Giant headline */}
        <h1 style={H.h1}>
          {[
            {text:'GET YOUR', color:'#fff'},
            {text:'BRAND INTO', color:'#fff'},
            {text:'HEADS,', color:'#1a5799'},
            {text:'HEARTS', color:'#fff'},
            {text:'& HANDS.', color:'rgba(255,255,255,0.22)'},
          ].map((line,i) => (
            <motion.span key={i} style={{display:'block',color:line.color}}
              initial={{opacity:0,y:60,skewY:2}} animate={{opacity:1,y:0,skewY:0}}
              transition={{duration:0.9,delay:2.1+i*0.1,ease:[0.16,1,0.3,1]}}>
              {line.text}
            </motion.span>
          ))}
        </h1>

        {/* Bottom section */}
        <motion.div style={H.bottom}
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
          transition={{duration:0.7,delay:2.8}}>
          <div style={H.bottomLeft}>
            <p style={H.tagline}>"...build your dream to taste of no comparison"</p>
            <div style={H.btns}>
              <MagneticButton>
                <Link to="/book" className="btn btn--primary">Book a Free Consultation</Link>
              </MagneticButton>
              <MagneticButton>
                <Link to="/work" className="btn btn--outline-white">View Our Work →</Link>
              </MagneticButton>
            </div>
            {/* Trust items */}
            <div style={H.trustItems}>
              {['One Table, One Team, One Bottom Line','Strategy-First. Results-Driven. Always.','No Recycled Strategies. No Safe Bets.'].map((t,i) => (
                <div key={i} style={H.trustItem}>
                  <span style={H.trustDot}/>
                  {t}
                </div>
              ))}
            </div>
          </div>
          {/* Stats — hidden on mobile */}
          <div style={H.stats} className="hero-stats">
            {[['8+','Service Areas'],['0%','Recycled Strategies'],['100%','Client-First']].map(([n,l],i) => (
              <div key={i} style={H.statItem}>
                {i>0 && <div style={H.statDivider}/>}
                <div style={H.statNum}>{n}</div>
                <div style={H.statLabel}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div style={H.scrollInd} className="scroll-ind"
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:3.2,duration:0.6}}>
        <motion.div style={H.scrollLine}
          animate={{scaleY:[1,1.4,1],opacity:[0.3,1,0.3]}}
          transition={{duration:2,repeat:Infinity,ease:'easeInOut'}}/>
        <span style={H.scrollText}>Scroll</span>
      </motion.div>
    </section>
  )
}

// ── Ticker ──
function Ticker() {
  const items = ['Strategy & Advisory','Branding & Creative','Integrated Advertising','Digital Marketing','Public Relations','Experiential Activation','Political Campaigns','Production & Collateral']
  const doubled = [...items,...items]
  return (
    <div style={{background:'#004080',padding:'13px 0',overflow:'hidden',whiteSpace:'nowrap'}}>
      <motion.div style={{display:'inline-flex'}}
        animate={{x:['0%','-50%']}} transition={{duration:32,repeat:Infinity,ease:'linear'}}>
        {doubled.map((item,i) => (
          <span key={i} style={{padding:'0 28px',fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1rem',fontWeight:600,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.85)'}}>
            {item} <span style={{color:'rgba(255,255,255,0.3)',padding:'0 4px'}}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

// ── Services Grid ──
function ServicesGrid() {
  const [hovered,setHovered] = useState(null)
  return (
    <section style={{padding:'120px 0 120px',background:'#fff'}}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:14,display:'flex'}}>What We Do</span></ScrollReveal>
            <ScrollReveal variant="up" delay={0.08}><h2 className="section-h2">EIGHT WAYS<br/>TO <em>DOMINATE</em><br/>YOUR MARKET.</h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={0.15}>
            <div style={{maxWidth:340}}>
              <p className="section-sub" style={{marginBottom:20}}>Every service is purpose-built to get your brand into heads, hearts, and hands. Strategy first. Always.</p>
              <MagneticButton><Link to="/services" className="btn btn--outline-navy">View All Services →</Link></MagneticButton>
            </div>
          </ScrollReveal>
        </div>
        <StaggerContainer stagger={0.07} style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:1,background:'#e0e6ed'}} className="services-grid">
          {SERVICES.map(svc => (
            <StaggerItem key={svc.slug} variant="up">
              <motion.div
                style={{background:hovered===svc.slug?'#004080':'#fff',padding:'36px 28px',borderTop:`3px solid ${hovered===svc.slug?'#004080':'transparent'}`,height:'100%',cursor:'default',transition:'background .25s,border-color .25s'}}
                onHoverStart={()=>setHovered(svc.slug)} onHoverEnd={()=>setHovered(null)}
                whileHover={{y:-3}} transition={{duration:0.22}}>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:700,color:hovered===svc.slug?'rgba(255,255,255,0.5)':'#b0b8c4',letterSpacing:'1px',marginBottom:12,transition:'color .25s'}}>{svc.num}</div>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.05rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.5px',color:hovered===svc.slug?'#fff':'#0a0a0a',marginBottom:10,lineHeight:1.2,transition:'color .25s'}}>{svc.title}</div>
                <div style={{fontSize:'0.8rem',color:hovered===svc.slug?'rgba(255,255,255,0.75)':'#606062',lineHeight:1.75,transition:'color .25s'}}>{svc.desc}</div>
                <motion.div style={{marginTop:16,fontSize:'1.1rem',color:hovered===svc.slug?'rgba(255,255,255,0.5)':'#e0e6ed'}} animate={{x:hovered===svc.slug?6:0}} transition={{duration:0.22}}>→</motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

// ── ONE TABLE ──
function OneTable() {
  return (
    <section style={{background:'#0a0a0a',padding:'160px 0',position:'relative',overflow:'hidden'}}>
      <motion.div style={{position:'absolute',top:'50%',left:'50%',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:900,fontSize:'32vw',color:'rgba(255,255,255,0.018)',lineHeight:1,pointerEvents:'none',userSelect:'none',letterSpacing:'-4px',zIndex:0,translateX:'-50%',translateY:'-50%'}} animate={{x:['-52%','-48%','-52%']}} transition={{duration:20,repeat:Infinity,ease:'easeInOut'}}>ONE</motion.div>
      <div className="container" style={{position:'relative',zIndex:1}}>
        <div className="one-table-grid">
          <div>
            <ScrollReveal variant="fade" delay={0.1}><div style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.25)',marginBottom:20}}>Our Philosophy</div></ScrollReveal>
            <ScrollReveal variant="left" delay={0.15}>
              <h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(5rem,11vw,11rem)',fontWeight:900,color:'#fff',lineHeight:0.85,textTransform:'uppercase',letterSpacing:'-2px',margin:0}}>ONE<br/>TABLE.</h2>
            </ScrollReveal>
            <ScrollReveal variant="up" delay={0.3}><div style={{width:60,height:3,background:'#004080',marginTop:32}}/></ScrollReveal>
          </div>
          <div>
            <ScrollReveal variant="up" delay={0.2}>
              <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.6rem,2.8vw,2.4rem)',fontWeight:400,fontStyle:'italic',color:'rgba(255,255,255,0.5)',lineHeight:1.35,marginBottom:44}}>
                We do not play the game.<br/><strong style={{color:'#fff',fontWeight:800,fontStyle:'normal'}}>We change it.</strong>
              </p>
            </ScrollReveal>
            <StaggerContainer stagger={0.1} delay={0.25} style={{display:'flex',flexDirection:'column',gap:16,marginBottom:44}}>
              {['No Recycled Strategies','No Safe Bets','No Business as Usual'].map(rule => (
                <StaggerItem key={rule} variant="left">
                  <motion.div style={{display:'flex',alignItems:'center',gap:16,fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'1px',color:'rgba(255,255,255,0.4)'}} whileHover={{color:'rgba(255,255,255,0.85)',x:6}} transition={{duration:0.2}}>
                    <span style={{color:'#004080',fontSize:'1.5rem'}}>—</span>{rule}
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ScrollReveal variant="up" delay={0.4}>
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                <MagneticButton><Link to="/about" className="btn btn--outline-white">Meet the Team →</Link></MagneticButton>
                <MagneticButton><Link to="/services" className="btn btn--outline-white">Our Services →</Link></MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Stats Bar ──
function StatsBar() {
  const [ref,inView] = useInView({triggerOnce:true,threshold:0.5})
  return (
    <div ref={ref} style={{background:'#004080',padding:'52px 0'}}>
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s,i) => (
            <div key={i} style={{padding:'0 32px',textAlign:'center',borderRight:i<3?'1px solid rgba(255,255,255,0.1)':'none'}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(2.4rem,4vw,4rem)',fontWeight:900,color:'#fff',lineHeight:1,marginBottom:6}}>
                {inView ? <CountUp start={0} end={s.value} duration={2.5} suffix={s.suffix}/> : `0${s.suffix}`}
              </div>
              <div style={{fontSize:'0.65rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.4)'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Why RUFADEM ──
function WhyRufadem() {
  const [hovered,setHovered] = useState(null)
  return (
    <section style={{padding:'100px 0',background:'#fff'}}>
      <div className="container">
        <div className="section-header-row" style={{marginBottom:52}}>
          <div>
            <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:14,display:'flex'}}>Why Us</span></ScrollReveal>
            <ScrollReveal variant="up" delay={0.08}><h2 className="section-h2">WHY BRANDS<br/>CHOOSE <em>RUFADEM.</em></h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={0.15}><p className="section-sub" style={{marginTop:'auto',paddingTop:14}}>Most agencies offer services. RUFADEM offers outcomes. There is a fundamental difference in how we think, how we work, and what we deliver.</p></ScrollReveal>
        </div>
        <StaggerContainer stagger={0.08} style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:1,background:'#e0e6ed'}} className="why-grid">
          {WHY_ITEMS.map((item,i) => (
            <StaggerItem key={i} variant="up">
              <motion.div style={{background:hovered===i?'#e8f0f8':'#fff',padding:'40px 34px',borderTop:`3px solid ${hovered===i?'#004080':'transparent'}`,height:'100%',cursor:'default',transition:'background .25s,border-color .25s'}} onHoverStart={()=>setHovered(i)} onHoverEnd={()=>setHovered(null)} whileHover={{y:-2}}>
                <div style={{fontSize:'1.5rem',marginBottom:14}}>{item.icon}</div>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:800,textTransform:'uppercase',letterSpacing:'0.5px',color:'#0a0a0a',marginBottom:10}}>{item.title}</div>
                <p style={{fontSize:'0.81rem',color:'#606062',lineHeight:1.8}}>{item.text}</p>
              </motion.div>
            </StaggerItem>
          ))}
          <StaggerItem variant="scale">
            <div style={{background:'#004080',padding:'40px 34px',display:'flex',flexDirection:'column',justifyContent:'space-between',height:'100%'}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.3rem',fontWeight:800,color:'#fff',textTransform:'uppercase',lineHeight:1.1,marginBottom:12}}>READY TO SEE WHAT RUFADEM CAN DO FOR YOU?</div>
              <div>
                <p style={{fontSize:'0.78rem',color:'rgba(255,255,255,0.55)',lineHeight:1.7,marginBottom:20}}>Book a free 30-minute consultation. No obligation.</p>
                <MagneticButton><Link to="/book" className="btn btn--white" style={{fontSize:'0.72rem'}}>Book Now →</Link></MagneticButton>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  )
}

// ── Work Preview ──
function WorkPreview() {
  const [active,setActive] = useState(null)
  const featured = PROJECTS[0]
  const rest = PROJECTS.slice(1,4)
  return (
    <section style={{padding:'100px 0',background:'#0a0a0a',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,64,128,0.15) 0%,transparent 60%)',pointerEvents:'none'}}/>
      <div className="container" style={{position:'relative',zIndex:1}}>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:32,marginBottom:48,flexWrap:'wrap'}}>
          <div>
            <ScrollReveal variant="up"><span className="eyebrow eyebrow--light" style={{marginBottom:12,display:'flex'}}>Selected Work</span></ScrollReveal>
            <ScrollReveal variant="up" delay={0.1}><h2 className="section-h2 section-h2--light">BRANDS WE'VE<br/><em>BUILT & MOVED.</em></h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={0.15}><MagneticButton><Link to="/work" style={{color:'rgba(255,255,255,0.5)',fontSize:'0.75rem',fontWeight:700,letterSpacing:'1px',textTransform:'uppercase',border:'1.5px solid rgba(255,255,255,0.2)',padding:'11px 22px',textDecoration:'none',display:'block',transition:'all .2s'}}>View All Work →</Link></MagneticButton></ScrollReveal>
        </div>
        <div className="work-preview-grid">
          <motion.div style={{position:'relative',overflow:'hidden',cursor:'pointer'}} className="work-featured" onHoverStart={()=>setActive('f')} onHoverEnd={()=>setActive(null)}>
            <motion.img src={featured.img} alt={featured.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block',minHeight:400}} animate={{scale:active==='f'?1.05:1}} transition={{duration:0.55}} loading="lazy"/>
            <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,16,48,0.9) 0%,rgba(0,64,128,0.4) 50%,transparent 100%)'}}/>
            <span className="badge" style={{position:'absolute',top:16,left:16}}>{featured.catLabel}</span>
            <div style={{position:'absolute',bottom:0,left:0,right:0,padding:28}}>
              <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.5rem',fontWeight:800,color:'#fff',textTransform:'uppercase',lineHeight:1.1,marginBottom:8}}>{featured.title}</h3>
              <p style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.6)',marginBottom:16}}>{featured.services}</p>
              <motion.span style={{display:'inline-flex',alignItems:'center',gap:6,color:'#fff',fontSize:'0.72rem',fontWeight:700,letterSpacing:'1px',textTransform:'uppercase',borderBottom:'1px solid rgba(255,255,255,0.3)',paddingBottom:2}} animate={{x:active==='f'?6:0}}>View Case Study →</motion.span>
            </div>
          </motion.div>
          {rest.map(proj => (
            <motion.div key={proj.id} style={{position:'relative',overflow:'hidden',cursor:'pointer'}} onHoverStart={()=>setActive(proj.id)} onHoverEnd={()=>setActive(null)}>
              <motion.img src={proj.img} alt={proj.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block',minHeight:200}} animate={{scale:active===proj.id?1.06:1}} transition={{duration:0.55}} loading="lazy"/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,0.82) 0%,transparent 60%)'}}/>
              <span className="badge" style={{position:'absolute',top:12,left:12}}>{proj.catLabel}</span>
              <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'16px 18px'}}>
                <h4 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.05rem',fontWeight:800,color:'#fff',textTransform:'uppercase'}}>{proj.title}</h4>
                <p style={{fontSize:'0.7rem',color:'rgba(255,255,255,0.5)'}}>{proj.services}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <ScrollReveal variant="up" delay={0.2}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:28,paddingTop:24,borderTop:'1px solid rgba(255,255,255,0.08)',flexWrap:'wrap',gap:16}}>
            <div style={{display:'flex',gap:28,flexWrap:'wrap'}}>
              {[['20+','Campaigns Executed'],['15+','Brands Transformed'],['10+','Events Activated']].map(([n,l]) => (
                <div key={l} style={{fontSize:'0.72rem',color:'rgba(255,255,255,0.35)'}}>
                  <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:700,color:'#fff'}}>{n}</span> {l}
                </div>
              ))}
            </div>
            <MagneticButton><Link to="/work" className="btn btn--primary" style={{fontSize:'0.75rem'}}>See All Projects →</Link></MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

// ── Testimonials ──
function Testimonials() {
  return (
    <section style={{padding:'88px 0',background:'#f4f7fb'}}>
      <div className="container">
        <div style={{textAlign:'center',marginBottom:52}}>
          <ScrollReveal variant="up"><span className="eyebrow" style={{justifyContent:'center',marginBottom:12,display:'flex'}}>Client Voices</span></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><h2 className="section-h2">WHAT CLIENTS SAY<br/><em>ABOUT US.</em></h2></ScrollReveal>
        </div>
        <StaggerContainer stagger={0.12} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}} className="testi-grid">
          {TESTIMONIALS.map((t,i) => (
            <StaggerItem key={i} variant="up">
              <motion.div style={{background:'#fff',padding:36,borderTop:'3px solid #004080',height:'100%'}} whileHover={{y:-4,boxShadow:'0 16px 48px rgba(0,64,128,0.1)'}} transition={{duration:0.25}}>
                <div style={{fontSize:'2.8rem',fontFamily:'Georgia,serif',color:'#d0e2f5',lineHeight:0.8,marginBottom:14,fontWeight:900}}>"</div>
                <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.15rem',fontWeight:600,color:'#0a0a0a',lineHeight:1.5,fontStyle:'italic',marginBottom:20}}>{t.quote}</p>
                <div style={{display:'flex',alignItems:'center',gap:12}}>
                  <div style={{width:40,height:40,borderRadius:'50%',background:'#004080',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,color:'#fff',fontSize:'0.9rem',flexShrink:0}}>{t.initial}</div>
                  <div><div style={{fontSize:'0.8rem',fontWeight:700,color:'#0a0a0a'}}>{t.name}</div><div style={{fontSize:'0.68rem',color:'#606062'}}>{t.role}</div></div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero/>
      <Ticker/>
      <ServicesGrid/>
      <OneTable/>
      <StatsBar/>
      <WhyRufadem/>
      <WorkPreview/>
      <Testimonials/>
      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>THIS IS WHERE<br/><em>WINNING</em> BEGINS.</h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><p>Campaigns do not win on hope.<br/>They win on force, focus, and fearless execution.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={0.2}>
            <div className="cta-band__btns">
              <MagneticButton><Link to="/book" className="btn btn--white">Book a Free Consultation</Link></MagneticButton>
              <MagneticButton><Link to="/work" className="btn btn--outline-white">View Our Work →</Link></MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

const H = {
  section:{position:'relative',minHeight:'100svh',background:'#0a0a0a',display:'flex',flexDirection:'column',overflow:'hidden'},
  video:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',zIndex:0,opacity:0.65},
  bg:{position:'absolute',inset:0,backgroundSize:'cover',backgroundPosition:'center top',zIndex:0,opacity:0.35},
  overlay:{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,0,0,0.72) 0%,rgba(0,20,56,0.6) 100%)',zIndex:1},
  watermark:{position:'absolute',right:'-6vw',bottom:'-8vw',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:900,fontSize:'52vw',color:'rgba(255,255,255,0.025)',lineHeight:1,pointerEvents:'none',userSelect:'none',zIndex:1},
  inner:{position:'relative',zIndex:2,maxWidth:1440,margin:'0 auto',padding:'120px 64px 48px',flex:1,display:'flex',flexDirection:'column',justifyContent:'space-between'},
  topRow:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:8},
  tag:{background:'rgba(0,64,128,0.18)',border:'1px solid rgba(0,64,128,0.4)',color:'#1a5799',padding:'5px 12px',fontFamily:"'Inter',sans-serif",fontSize:'0.65rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase'},
  loc:{fontFamily:"'Inter',sans-serif",fontSize:'0.65rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.2)'},
  h1:{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(4rem,11.5vw,13rem)',fontWeight:900,lineHeight:0.88,letterSpacing:'-1px',textTransform:'uppercase',margin:0,flex:1,display:'flex',flexDirection:'column',justifyContent:'center'},
  bottom:{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:32,paddingTop:32,borderTop:'1px solid rgba(255,255,255,0.08)',marginTop:32,flexWrap:'wrap'},
  bottomLeft:{flex:1,minWidth:280},
  tagline:{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1rem',fontStyle:'italic',color:'rgba(255,255,255,0.38)',letterSpacing:'0.5px',marginBottom:20},
  btns:{display:'flex',gap:12,flexWrap:'wrap',marginBottom:24},
  trustItems:{display:'flex',flexDirection:'column',gap:10},
  trustItem:{display:'flex',alignItems:'center',gap:10,fontSize:'0.75rem',color:'rgba(255,255,255,0.4)',fontFamily:"'Inter',sans-serif"},
  trustDot:{width:5,height:5,borderRadius:'50%',background:'#004080',flexShrink:0,display:'inline-block'},
  stats:{display:'flex',alignItems:'center',flexShrink:0},
  statItem:{display:'flex',alignItems:'center'},
  statDivider:{width:1,height:40,background:'rgba(255,255,255,0.1)',margin:'0 24px'},
  statNum:{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.8rem',fontWeight:900,color:'#fff',lineHeight:1},
  statLabel:{fontFamily:"'Inter',sans-serif",fontSize:'0.58rem',fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,0.3)',marginTop:3},
  scrollInd:{position:'absolute',bottom:40,left:64,display:'flex',flexDirection:'column',alignItems:'center',gap:8,zIndex:2},
  scrollLine:{width:1,height:48,background:'rgba(255,255,255,0.2)',transformOrigin:'top'},
  scrollText:{fontFamily:"'Inter',sans-serif",fontSize:'0.58rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.2)',writingMode:'vertical-rl'},
}
