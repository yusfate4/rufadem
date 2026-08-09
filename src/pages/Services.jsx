import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { SERVICES, IMAGES } from '../data'

export default function Services() {
  return (
    <>
      <section className="page-hero"
        style={{ backgroundImage:`url(${IMAGES.servicesBanner})`, backgroundSize:'cover', backgroundPosition:'center' }}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.3}}>What We Do</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5,ease:[0.16,1,0.3,1]}}>EIGHT WAYS<br/>TO <em>WIN</em><br/>YOUR MARKET.</motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.75}}>From insight-led strategy to immersive brand experiences — every RUFADEM service is designed to get your brand into heads, hearts, and hands.</motion.p>
        </div>
      </section>

      {/* Visual banner */}
      <div style={{position:'relative',overflow:'hidden',borderLeft:'4px solid #004080'}}>
        <img src={IMAGES.servicesBanner} alt="" loading="lazy" style={{width:'100%',height:'clamp(160px,22vw,260px)',objectFit:'cover',filter:'brightness(0.72)'}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to right,rgba(0,0,0,0.7),transparent)',display:'flex',alignItems:'center',padding:'clamp(24px,5vw,64px)'}}>
          <div>
            <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.5)',marginBottom:8}}>8 Service Areas</div>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.2rem,3vw,2rem)',fontWeight:900,color:'#fff',textTransform:'uppercase',lineHeight:1.1}}>Strategy · Creative · Digital<br/>PR · Experiential · Political</div>
          </div>
        </div>
      </div>

      {/* Services list */}
      <section style={{padding:'clamp(48px,8vw,80px) 0',background:'#fff'}}>
        <div className="container">
          {SERVICES.map((svc,i) => (
            <ScrollReveal key={svc.slug} variant={i%2===0?'left':'right'} delay={0.05}>
              <motion.div style={{padding:'clamp(28px,5vw,48px) 0',borderBottom:'1px solid #e0e6ed'}}
                whileHover={{x:4}} transition={{duration:0.2}}>
                <div className="service-block-grid">
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(2rem,5vw,3.5rem)',fontWeight:900,color:'#e0e6ed',lineHeight:1}}>{svc.num}</div>
                  <div>
                    <span style={{display:'inline-block',background:'#004080',color:'#fff',padding:'3px 10px',fontSize:'0.58rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',marginBottom:12}}>{svc.title.split('&')[0].trim()}</span>
                    <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3vw,1.8rem)',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:12,lineHeight:1.1}}>{svc.title}</h3>
                    <p style={{fontSize:'0.88rem',color:'#606062',lineHeight:1.8,marginBottom:18,maxWidth:560}}>{svc.detail}</p>
                    <ul style={{listStyle:'none',display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:6,maxWidth:520}}>
                      {svc.items.map(item => (
                        <li key={item} style={{fontSize:'0.8rem',color:'#606062',display:'flex',alignItems:'baseline',gap:8}}>
                          <span style={{color:'#004080',fontWeight:700,flexShrink:0}}>→</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>LET'S <em>GET</em><br/>TO WORK.</h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><p>Tell us about your project and we'll get back to you within 24 hours.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={0.2}><div className="cta-band__btns" style={{justifyContent:'center'}}><MagneticButton><Link to="/book" className="btn btn--white">Start a Project →</Link></MagneticButton></div></ScrollReveal>
        </div>
      </section>
    </>
  )
}
