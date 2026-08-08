import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { SERVICES, IMAGES } from '../data'

export default function Careers() {
  return (
    <>
      <section className="page-hero" style={{backgroundImage:`url(${IMAGES.careersBanner})`,backgroundSize:'cover',backgroundPosition:'center'}}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.3}}>Join the Table</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5,ease:[0.16,1,0.3,1]}}>MAKE A MARK<br />THEY CANNOT <em>ERASE.</em></motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.75}}>If you are wired to outwork, outthink, and outperform — step forward.</motion.p>
        </div>
      </section>

      {/* Manifesto */}
      <section style={{padding:'100px 0',background:'#0a0a0a',position:'relative',overflow:'hidden'}}>
        <div className="container" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
          <div>
            <ScrollReveal variant="up"><div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.2)',marginBottom:8}}>We do not play the game.</div></ScrollReveal>
            <StaggerContainer stagger={0.08} delay={0.1} style={{display:'flex',flexDirection:'column',gap:6,marginBottom:32}}>
              {['WE CHANGE IT.','NO RECYCLED STRATEGIES.','NO SAFE BETS.','NO BUSINESS AS USUAL.'].map((line,i) => (
                <StaggerItem key={line} variant="left">
                  <motion.div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3.5vw,2.6rem)',fontWeight:800,textTransform:'uppercase',letterSpacing:'1px',color:i===0?'rgba(255,255,255,0.85)':'rgba(255,255,255,0.18)'}} whileHover={{color:'rgba(255,255,255,0.65)'}}>
                    {line}
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ScrollReveal variant="up" delay={0.3}><p style={{fontSize:'0.88rem',color:'rgba(255,255,255,0.4)',lineHeight:1.85,maxWidth:420}}>We architect victories. We build teams ready for battle. If you are wired to outwork, outthink, and outperform — step forward. Leave a mark they cannot erase.</p></ScrollReveal>
          </div>
          <div>
            <ScrollReveal variant="up" delay={0.15}>
              <div style={{overflow:'hidden',position:'relative',marginBottom:14,borderLeft:'3px solid #004080'}}>
                <img src={IMAGES.careersBanner} alt="Join RUFADEM" loading="lazy" style={{width:'100%',height:200,objectFit:'cover',display:'block',opacity:0.7,filter:'brightness(0.8)'}}/>
                <div style={{position:'absolute',bottom:0,left:0,right:0,background:'linear-gradient(to top,rgba(0,0,0,0.6),transparent)',padding:'12px 16px'}}>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'0.9rem',fontWeight:800,color:'#fff',textTransform:'uppercase',letterSpacing:'1px'}}>Leave a Mark They Cannot Erase.</div>
                </div>
              </div>
            </ScrollReveal>
            {[['Why Join RUFADEM?','You are not joining a company. You are joining a movement.'],['One Table, One Team.','No silos. No hierarchies that block great ideas. Just one table.']].map(([title,text]) => (
              <ScrollReveal key={title} variant="up" delay={0.2}>
                <div style={{background:'rgba(0,64,128,0.2)',border:'1px solid rgba(0,64,128,0.35)',padding:24,marginBottom:12}}>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.1rem',fontWeight:700,color:'#fff',textTransform:'uppercase',marginBottom:8}}>{title}</div>
                  <p style={{fontSize:'0.8rem',color:'rgba(255,255,255,0.45)',lineHeight:1.65}}>{text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section style={{padding:'80px 0',background:'#f4f7fb'}}>
        <div style={{maxWidth:760,margin:'0 auto',padding:'0 48px'}}>
          <ScrollReveal variant="up"><h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'2.6rem',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',marginBottom:8}}>APPLY NOW.</h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><p style={{fontSize:'0.88rem',color:'#606062',marginBottom:40,lineHeight:1.7}}>Complete the form below. Our team will be in touch within 48 hours.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={0.15}>
            <form style={{display:'flex',flexDirection:'column',gap:16}} onSubmit={e=>{e.preventDefault();alert('Form submitted! Connect to your backend or EmailJS.')}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
                {[['Full Name *','text','Your full name'],['Location *','text','City, State']].map(([l,t,p]) => (
                  <label key={l} style={{display:'flex',flexDirection:'column',gap:6}}>
                    <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>{l}</span>
                    <input type={t} placeholder={p} required style={{padding:'13px 16px',border:'1.5px solid #e0e6ed',background:'#fff',fontFamily:"'Inter',sans-serif",fontSize:'0.85rem',outline:'none'}}/>
                  </label>
                ))}
              </div>
              <label style={{display:'flex',flexDirection:'column',gap:6}}>
                <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Email Address *</span>
                <input type="email" placeholder="your@email.com" required style={{padding:'13px 16px',border:'1.5px solid #e0e6ed',background:'#fff',fontFamily:"'Inter',sans-serif",fontSize:'0.85rem',outline:'none'}}/>
              </label>
              <label style={{display:'flex',flexDirection:'column',gap:6}}>
                <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Area of Interest *</span>
                <select required style={{padding:'13px 16px',border:'1.5px solid #e0e6ed',background:'#fff',fontFamily:"'Inter',sans-serif",fontSize:'0.85rem',outline:'none',appearance:'none'}}>
                  <option value="">Select your area</option>
                  {SERVICES.map(s=><option key={s.slug}>{s.title}</option>)}
                  <option>IT & Technology</option><option>Operations / Admin</option><option>Other</option>
                </select>
              </label>
              <label style={{display:'flex',flexDirection:'column',gap:6}}>
                <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Cover Letter *</span>
                <textarea required rows={5} placeholder="Tell us why you want to join RUFADEM..." style={{padding:'13px 16px',border:'1.5px solid #e0e6ed',background:'#fff',fontFamily:"'Inter',sans-serif",fontSize:'0.85rem',outline:'none',resize:'vertical'}}/>
              </label>
              <MagneticButton><motion.button type="submit" whileHover={{scale:1.01}} whileTap={{scale:0.99}} style={{background:'#004080',color:'#fff',padding:15,width:'100%',fontSize:'0.78rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',border:'none',marginTop:8,cursor:'none'}}>Submit Application — Step Forward →</motion.button></MagneticButton>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
