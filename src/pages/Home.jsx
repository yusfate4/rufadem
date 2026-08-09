import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { IMAGES, SERVICES, WHY_ITEMS, STATS, PROJECTS, TESTIMONIALS } from '../data'

/* ── Hero ── */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start','end start'] })
  const textY = useTransform(scrollYProgress,[0,1],['0%','12%'])
  return (
    <section ref={ref} style={{position:'relative',minHeight:'100svh',background:'#0a0a0a',display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <video autoPlay muted loop playsInline preload="auto"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',zIndex:0,opacity:.65}}
        onError={e=>e.target.style.display='none'}>
        <source src="/assets/video1.mp4" type="video/mp4"/>
      </video>
      <div style={{position:'absolute',inset:0,backgroundImage:`url(${IMAGES.hero})`,backgroundSize:'cover',backgroundPosition:'center',zIndex:0,opacity:.3}}/>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,0,0,.78) 0%,rgba(0,20,56,.65) 100%)',zIndex:1}}/>
      <div style={{position:'absolute',right:'-6vw',bottom:'-8vw',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:900,fontSize:'52vw',color:'rgba(255,255,255,.025)',lineHeight:1,pointerEvents:'none',userSelect:'none',zIndex:1,overflow:'hidden'}}>R</div>

      <motion.div style={{position:'relative',zIndex:2,width:'100%',maxWidth:1440,margin:'0 auto',padding:'clamp(90px,14vw,120px) clamp(18px,5vw,64px) clamp(36px,6vw,48px)',flex:1,display:'flex',flexDirection:'column',justifyContent:'space-between',y:textY}}>
        {/* Top row */}
        <motion.div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'clamp(24px,4vw,40px)',flexWrap:'wrap',gap:8}} initial={{opacity:0,y:-16}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:2}}>
          <div style={{background:'rgba(0,64,128,.18)',border:'1px solid rgba(0,64,128,.4)',color:'#1a5799',padding:'5px 12px',fontFamily:"'Inter',sans-serif",fontSize:'clamp(.55rem,.9vw,.68rem)',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase'}}>
            Nigeria's Full-Service Communications Agency
          </div>
          <div style={{fontFamily:"'Inter',sans-serif",fontSize:'clamp(.55rem,.9vw,.65rem)',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,.2)',display:'none'}} className="hero-loc">
            Lagos — Nigeria
          </div>
        </motion.div>

        {/* Giant headline */}
        <h1 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(3.2rem,11.5vw,13rem)',fontWeight:900,lineHeight:.88,letterSpacing:'-1px',textTransform:'uppercase',margin:0,flex:1,display:'flex',flexDirection:'column',justifyContent:'center'}}>
          {[{t:'GET YOUR',c:'#fff'},{t:'BRAND INTO',c:'#fff'},{t:'HEADS,',c:'#1a5799'},{t:'HEARTS',c:'#fff'},{t:'& HANDS.',c:'rgba(255,255,255,.22)'}].map((line,i)=>(
            <motion.span key={i} style={{display:'block',color:line.c}}
              initial={{opacity:0,y:60,skewY:2}} animate={{opacity:1,y:0,skewY:0}}
              transition={{duration:.9,delay:2.1+i*.1,ease:[.16,1,.3,1]}}>
              {line.t}
            </motion.span>
          ))}
        </h1>

        {/* Bottom bar */}
        <motion.div style={{paddingTop:'clamp(20px,3vw,32px)',borderTop:'1px solid rgba(255,255,255,.08)',marginTop:'clamp(20px,3vw,32px)'}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:2.8}}>
          <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.85rem,1.2vw,1rem)',fontStyle:'italic',color:'rgba(255,255,255,.38)',letterSpacing:'.5px',marginBottom:'clamp(14px,2vw,20px)'}}>
            "...build your dream to taste of no comparison"
          </p>
          <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:'clamp(14px,2vw,24px)'}}>
            <MagneticButton><Link to="/book" className="btn btn--primary">Book a Free Consultation</Link></MagneticButton>
            <MagneticButton><Link to="/work" className="btn btn--outline-white">View Our Work →</Link></MagneticButton>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {['One Table, One Team, One Bottom Line','Strategy-First. Results-Driven. Always.','No Recycled Strategies. No Safe Bets.'].map((t,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:8,fontSize:'clamp(.68rem,.9vw,.75rem)',color:'rgba(255,255,255,.4)'}}>
                <span style={{width:5,height:5,borderRadius:'50%',background:'#004080',flexShrink:0,display:'inline-block'}}/>
                {t}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div style={{position:'absolute',bottom:32,left:'clamp(18px,5vw,64px)',display:'flex',flexDirection:'column',alignItems:'center',gap:8,zIndex:2}} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:3.2,duration:.6}}>
        <motion.div style={{width:1,height:40,background:'rgba(255,255,255,.2)'}} animate={{scaleY:[1,1.4,1],opacity:[.3,1,.3]}} transition={{duration:2,repeat:Infinity}}/>
        <span style={{fontFamily:"'Inter',sans-serif",fontSize:'.55rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,.2)',writingMode:'vertical-rl'}}>Scroll</span>
      </motion.div>
    </section>
  )
}

/* ── Ticker ── */
function Ticker() {
  const items = ['Strategy & Advisory','Branding & Creative','Integrated Advertising','Digital Marketing','Public Relations','Experiential Activation','Political Campaigns','Production & Collateral']
  const doubled = [...items,...items]
  return (
    <div style={{background:'#004080',padding:'12px 0',overflow:'hidden',whiteSpace:'nowrap'}}>
      <motion.div style={{display:'inline-flex'}} animate={{x:['0%','-50%']}} transition={{duration:30,repeat:Infinity,ease:'linear'}}>
        {doubled.map((item,i)=>(
          <span key={i} style={{padding:'0 clamp(16px,3vw,28px)',fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.85rem,1.5vw,1rem)',fontWeight:600,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,.85)'}}>
            {item} <span style={{color:'rgba(255,255,255,.3)',padding:'0 4px'}}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ── Services Grid — uses CSS class rfd-services-grid ── */
function ServicesGrid() {
  const [hov,setHov] = useState(null)
  return (
    <section style={{padding:'clamp(60px,8vw,120px) 0',background:'#fff'}}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:12,display:'flex'}}>What We Do</span></ScrollReveal>
            <ScrollReveal variant="up" delay={.08}><h2 className="section-h2">EIGHT WAYS<br/>TO <em>DOMINATE</em><br/>YOUR MARKET.</h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={.15}>
            <div style={{maxWidth:340}}>
              <p className="section-sub" style={{marginBottom:20}}>Every service purpose-built to get your brand into heads, hearts, and hands. Strategy first. Always.</p>
              <MagneticButton><Link to="/services" className="btn btn--outline-navy">View All Services →</Link></MagneticButton>
            </div>
          </ScrollReveal>
        </div>
        {/* KEY: layout in CSS class ONLY — no inline gridTemplateColumns */}
        <StaggerContainer stagger={.07} className="rfd-services-grid">
          {SERVICES.map(svc=>(
            <StaggerItem key={svc.slug} variant="up">
              <motion.div
                style={{background:hov===svc.slug?'#004080':'#fff',padding:'clamp(24px,4vw,36px) clamp(18px,3vw,28px)',borderTop:`3px solid ${hov===svc.slug?'#004080':'transparent'}`,height:'100%',transition:'background .25s,border-color .25s'}}
                onHoverStart={()=>setHov(svc.slug)} onHoverEnd={()=>setHov(null)} whileHover={{y:-3}}>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,1.5vw,1.1rem)',fontWeight:700,color:hov===svc.slug?'rgba(255,255,255,.5)':'#b0b8c4',letterSpacing:'1px',marginBottom:10,transition:'color .25s'}}>{svc.num}</div>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,1.5vw,1.05rem)',fontWeight:700,textTransform:'uppercase',letterSpacing:'.5px',color:hov===svc.slug?'#fff':'#0a0a0a',marginBottom:8,lineHeight:1.2,transition:'color .25s'}}>{svc.title}</div>
                <div style={{fontSize:'clamp(.75rem,1.2vw,.8rem)',color:hov===svc.slug?'rgba(255,255,255,.75)':'#606062',lineHeight:1.75,transition:'color .25s'}}>{svc.desc}</div>
                <motion.div style={{marginTop:14,fontSize:'1rem',color:hov===svc.slug?'rgba(255,255,255,.5)':'#e0e6ed'}} animate={{x:hov===svc.slug?5:0}}>→</motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ── ONE TABLE ── */
function OneTable() {
  return (
    <section style={{background:'#0a0a0a',padding:'clamp(80px,12vw,160px) 0',position:'relative',overflow:'hidden'}}>
      <motion.div style={{position:'absolute',top:'50%',left:'50%',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:900,fontSize:'32vw',color:'rgba(255,255,255,.018)',lineHeight:1,pointerEvents:'none',userSelect:'none',letterSpacing:'-4px',zIndex:0,translateX:'-50%',translateY:'-50%',whiteSpace:'nowrap'}} animate={{x:['-52%','-48%','-52%']}} transition={{duration:20,repeat:Infinity,ease:'easeInOut'}}>ONE</motion.div>
      <div className="container" style={{position:'relative',zIndex:1}}>
        {/* KEY: layout in CSS class ONLY */}
        <div className="rfd-onetable-grid">
          <div>
            <ScrollReveal variant="fade" delay={.1}><div style={{fontSize:'.62rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,.25)',marginBottom:18}}>Our Philosophy</div></ScrollReveal>
            <ScrollReveal variant="left" delay={.15}>
              <h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(4.5rem,11vw,11rem)',fontWeight:900,color:'#fff',lineHeight:.85,textTransform:'uppercase',letterSpacing:'-2px',margin:0}}>ONE<br/>TABLE.</h2>
            </ScrollReveal>
            <ScrollReveal variant="up" delay={.3}><div style={{width:60,height:3,background:'#004080',marginTop:28}}/></ScrollReveal>
          </div>
          <div>
            <ScrollReveal variant="up" delay={.2}>
              <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,2.8vw,2.4rem)',fontWeight:400,fontStyle:'italic',color:'rgba(255,255,255,.5)',lineHeight:1.35,marginBottom:'clamp(28px,5vw,44px)'}}>
                We do not play the game.<br/><strong style={{color:'#fff',fontWeight:800,fontStyle:'normal'}}>We change it.</strong>
              </p>
            </ScrollReveal>
            <StaggerContainer stagger={.1} delay={.25} style={{display:'flex',flexDirection:'column',gap:14,marginBottom:'clamp(28px,5vw,44px)'}}>
              {['No Recycled Strategies','No Safe Bets','No Business as Usual'].map(rule=>(
                <StaggerItem key={rule} variant="left">
                  <motion.div style={{display:'flex',alignItems:'center',gap:14,fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,1.8vw,1.1rem)',fontWeight:700,textTransform:'uppercase',letterSpacing:'1px',color:'rgba(255,255,255,.4)'}} whileHover={{color:'rgba(255,255,255,.85)',x:6}} transition={{duration:.2}}>
                    <span style={{color:'#004080',fontSize:'1.4rem',flexShrink:0}}>—</span>{rule}
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ScrollReveal variant="up" delay={.4}>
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

/* ── Stats Bar — CSS class handles grid ── */
function StatsBar() {
  const [ref,inView] = useInView({triggerOnce:true,threshold:.5})
  return (
    <div ref={ref} style={{background:'#004080',padding:'clamp(36px,5vw,52px) 0'}}>
      <div className="container">
        {/* KEY: layout in CSS class ONLY */}
        <div className="rfd-stats-grid">
          {STATS.map((s,i)=>(
            <div key={i} style={{padding:'0 clamp(12px,2.5vw,28px)',textAlign:'center',borderRight:i<3?'1px solid rgba(255,255,255,.1)':'none'}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(2rem,5vw,4rem)',fontWeight:900,color:'#fff',lineHeight:1,marginBottom:5}}>
                {inView?<CountUp start={0} end={s.value} duration={2.5} suffix={s.suffix}/>:`0${s.suffix}`}
              </div>
              <div style={{fontSize:'clamp(.55rem,.9vw,.65rem)',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,.4)'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Why RUFADEM — CSS class handles grid ── */
function WhyRufadem() {
  const [hov,setHov] = useState(null)
  return (
    <section style={{padding:'clamp(60px,8vw,100px) 0',background:'#fff'}}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:12,display:'flex'}}>Why Us</span></ScrollReveal>
            <ScrollReveal variant="up" delay={.08}><h2 className="section-h2">WHY BRANDS<br/>CHOOSE <em>RUFADEM.</em></h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={.15}><p className="section-sub" style={{marginTop:'auto',paddingTop:12}}>Most agencies offer services. RUFADEM offers outcomes.</p></ScrollReveal>
        </div>
        {/* KEY: layout in CSS class ONLY */}
        <StaggerContainer stagger={.08} className="rfd-why-grid">
          {WHY_ITEMS.map((item,i)=>(
            <StaggerItem key={i} variant="up">
              <motion.div style={{background:hov===i?'#e8f0f8':'#fff',padding:'clamp(28px,4vw,40px) clamp(20px,3.5vw,34px)',borderTop:`3px solid ${hov===i?'#004080':'transparent'}`,height:'100%',transition:'background .25s,border-color .25s'}} onHoverStart={()=>setHov(i)} onHoverEnd={()=>setHov(null)} whileHover={{y:-2}}>
                <div style={{fontSize:'clamp(1.1rem,2.5vw,1.5rem)',marginBottom:12}}>{item.icon}</div>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.95rem,1.8vw,1.1rem)',fontWeight:800,textTransform:'uppercase',letterSpacing:'.5px',color:'#0a0a0a',marginBottom:8}}>{item.title}</div>
                <p style={{fontSize:'clamp(.75rem,1.2vw,.81rem)',color:'#606062',lineHeight:1.8}}>{item.text}</p>
              </motion.div>
            </StaggerItem>
          ))}
          <StaggerItem variant="scale">
            <div style={{background:'#004080',padding:'clamp(28px,4vw,40px) clamp(20px,3.5vw,34px)',display:'flex',flexDirection:'column',justifyContent:'space-between',height:'100%'}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1rem,2vw,1.3rem)',fontWeight:800,color:'#fff',textTransform:'uppercase',lineHeight:1.1,marginBottom:10}}>READY TO SEE WHAT RUFADEM CAN DO?</div>
              <div>
                <p style={{fontSize:'.78rem',color:'rgba(255,255,255,.55)',lineHeight:1.7,marginBottom:18}}>Free 30-minute consultation. No obligation.</p>
                <MagneticButton><Link to="/book" className="btn btn--white" style={{fontSize:'.72rem'}}>Book Now →</Link></MagneticButton>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ── Work Preview ── */
function WorkPreview() {
  const [act,setAct] = useState(null)
  const featured = PROJECTS[0]
  const rest = PROJECTS.slice(1,4)
  return (
    <section style={{padding:'clamp(60px,8vw,100px) 0',background:'#0a0a0a',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,64,128,.15) 0%,transparent 60%)',pointerEvents:'none'}}/>
      <div className="container" style={{position:'relative',zIndex:1}}>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:24,marginBottom:'clamp(32px,5vw,48px)',flexWrap:'wrap'}}>
          <div>
            <ScrollReveal variant="up"><span className="eyebrow eyebrow--light" style={{marginBottom:10,display:'flex'}}>Selected Work</span></ScrollReveal>
            <ScrollReveal variant="up" delay={.1}><h2 className="section-h2 section-h2--light">BRANDS WE'VE<br/><em>BUILT & MOVED.</em></h2></ScrollReveal>
          </div>
          <ScrollReveal variant="up" delay={.15}>
            <MagneticButton><Link to="/work" style={{color:'rgba(255,255,255,.5)',fontSize:'.75rem',fontWeight:700,letterSpacing:'1px',textTransform:'uppercase',border:'1.5px solid rgba(255,255,255,.2)',padding:'11px 20px',textDecoration:'none',display:'block',transition:'all .2s'}}>View All Work →</Link></MagneticButton>
          </ScrollReveal>
        </div>

        {/* KEY: layout in CSS class ONLY — no negative margin on mobile */}
        <div className="rfd-work-preview">
          <motion.div style={{position:'relative',overflow:'hidden',cursor:'pointer'}} className="rfd-work-featured" onHoverStart={()=>setAct('f')} onHoverEnd={()=>setAct(null)}>
            <motion.img src={featured.img} alt={featured.title} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',minHeight:'clamp(260px,40vw,400px)'}} animate={{scale:act==='f'?1.05:1}} transition={{duration:.55}}/>
            <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,16,48,.9) 0%,rgba(0,64,128,.4) 50%,transparent 100%)'}}/>
            <span className="badge" style={{position:'absolute',top:14,left:14}}>{featured.catLabel}</span>
            <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'clamp(14px,3vw,28px)'}}>
              <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1rem,2vw,1.5rem)',fontWeight:800,color:'#fff',textTransform:'uppercase',lineHeight:1.1,marginBottom:6}}>{featured.title}</h3>
              <p style={{fontSize:'.72rem',color:'rgba(255,255,255,.6)',marginBottom:12}}>{featured.services}</p>
              <motion.span style={{display:'inline-flex',alignItems:'center',gap:6,color:'#fff',fontSize:'.7rem',fontWeight:700,letterSpacing:'1px',textTransform:'uppercase',borderBottom:'1px solid rgba(255,255,255,.3)',paddingBottom:2}} animate={{x:act==='f'?5:0}}>View Case Study →</motion.span>
            </div>
          </motion.div>
          {rest.map(proj=>(
            <motion.div key={proj.id} style={{position:'relative',overflow:'hidden',cursor:'pointer',minHeight:'clamp(180px,25vw,310px)'}} onHoverStart={()=>setAct(proj.id)} onHoverEnd={()=>setAct(null)}>
              <motion.img src={proj.img} alt={proj.title} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',minHeight:'clamp(180px,25vw,310px)'}} animate={{scale:act===proj.id?1.06:1}} transition={{duration:.55}}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,.82) 0%,transparent 60%)'}}/>
              <span className="badge" style={{position:'absolute',top:10,left:10,fontSize:'.56rem'}}>{proj.catLabel}</span>
              <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'clamp(10px,2vw,16px) clamp(12px,2.5vw,18px)'}}>
                <h4 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(.9rem,1.8vw,1.05rem)',fontWeight:800,color:'#fff',textTransform:'uppercase'}}>{proj.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        <ScrollReveal variant="up" delay={.2}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:24,paddingTop:20,borderTop:'1px solid rgba(255,255,255,.08)',flexWrap:'wrap',gap:14}}>
            <div style={{display:'flex',gap:'clamp(16px,3vw,28px)',flexWrap:'wrap'}}>
              {[['20+','Campaigns Executed'],['15+','Brands Transformed'],['10+','Events Activated']].map(([n,l])=>(
                <div key={l} style={{fontSize:'.72rem',color:'rgba(255,255,255,.35)'}}>
                  <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:700,color:'#fff'}}>{n}</span> {l}
                </div>
              ))}
            </div>
            <MagneticButton><Link to="/work" className="btn btn--primary" style={{fontSize:'.75rem'}}>See All Projects →</Link></MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

/* ── Testimonials — CSS class handles grid ── */
function Testimonials() {
  return (
    <section style={{padding:'clamp(56px,8vw,88px) 0',background:'#f4f7fb'}}>
      <div className="container">
        <div style={{textAlign:'center',marginBottom:'clamp(32px,5vw,52px)'}}>
          <ScrollReveal variant="up"><span className="eyebrow" style={{justifyContent:'center',marginBottom:10,display:'flex'}}>Client Voices</span></ScrollReveal>
          <ScrollReveal variant="up" delay={.1}><h2 className="section-h2">WHAT CLIENTS SAY<br/><em>ABOUT US.</em></h2></ScrollReveal>
        </div>
        {/* KEY: layout in CSS class ONLY */}
        <StaggerContainer stagger={.12} className="rfd-testi-grid">
          {TESTIMONIALS.map((t,i)=>(
            <StaggerItem key={i} variant="up">
              <motion.div style={{background:'#fff',padding:'clamp(24px,4vw,36px)',borderTop:'3px solid #004080',height:'100%'}} whileHover={{y:-4,boxShadow:'0 16px 48px rgba(0,64,128,.1)'}} transition={{duration:.25}}>
                <div style={{fontSize:'clamp(2rem,4vw,2.8rem)',fontFamily:'Georgia,serif',color:'#d0e2f5',lineHeight:.8,marginBottom:12,fontWeight:900}}>"</div>
                <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1rem,2vw,1.15rem)',fontWeight:600,color:'#0a0a0a',lineHeight:1.5,fontStyle:'italic',marginBottom:18}}>{t.quote}</p>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{width:36,height:36,borderRadius:'50%',background:'#004080',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,color:'#fff',fontSize:'.9rem',flexShrink:0}}>{t.initial}</div>
                  <div><div style={{fontSize:'.78rem',fontWeight:700,color:'#0a0a0a'}}>{t.name}</div><div style={{fontSize:'.66rem',color:'#606062'}}>{t.role}</div></div>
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
      <Hero/><Ticker/><ServicesGrid/><OneTable/><StatsBar/><WhyRufadem/><WorkPreview/><Testimonials/>
      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>THIS IS WHERE<br/><em>WINNING</em> BEGINS.</h2></ScrollReveal>
          <ScrollReveal variant="up" delay={.1}><p>Campaigns do not win on hope.<br/>They win on force, focus, and fearless execution.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={.2}>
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
