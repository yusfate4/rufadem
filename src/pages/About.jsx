import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { TEAM, IMAGES } from '../data'

const VALUES = [
  { n:'01', title:'No Recycled Strategies', text:"Every brand is unique. We create strategies from scratch — never copy-paste solutions." },
  { n:'02', title:'No Safe Bets', text:"Bold ideas win markets. We push clients toward moves that actually move the needle." },
  { n:'03', title:'No Business as Usual', text:"We challenge convention in every strategy, every campaign, every deliverable." },
  { n:'04', title:'Excellence Without Exception', text:"Quality is non-negotiable. Excellence is not the goal — it is the baseline." },
  { n:'05', title:'Genuine Partnership', text:"We do not work for clients. We work with them. There is a difference." },
  { n:'06', title:'Built to Win', text:"Every strategy, every campaign — built with one goal from day one: victory." },
]

export default function About() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `url(${IMAGES.aboutOffice})`, backgroundSize:'cover', backgroundPosition:'center' }}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.3}}>About RUFADEM</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5,ease:[0.16,1,0.3,1]}}>NOT THE <em>BIGGEST.</em><br />THE BEST.</motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.75}}>Driven by the desire to be a respected agency known for the highest standards of quality.</motion.p>
        </div>
      </section>

      {/* Story */}
      <section style={{padding:'120px 0',background:'#fff'}}>
        <div style={{maxWidth:1240,margin:'0 auto',padding:'0 48px',display:'grid',gridTemplateColumns:'1fr 1.8fr',gap:80,alignItems:'start'}}>
          <div style={{position:'sticky',top:100}}>
            <ScrollReveal variant="up"><div style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'#004080',marginBottom:14}}>Who We Are</div></ScrollReveal>
            <ScrollReveal variant="up" delay={0.1}><h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'2.4rem',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',lineHeight:1}}>A different kind of agency.</h2></ScrollReveal>
          </div>
          <div>
            <ScrollReveal variant="up" delay={0.1}>
              <div style={{overflow:'hidden',marginBottom:32,borderLeft:'4px solid #004080',position:'relative'}}>
                <img src={IMAGES.aboutStory} alt="RUFADEM team" loading="lazy" style={{width:'100%',height:280,objectFit:'cover',display:'block',filter:'brightness(0.88)'}}/>
                <div style={{position:'absolute',bottom:0,left:0,right:0,background:'linear-gradient(to top,rgba(0,64,128,0.7),transparent)',padding:'16px 20px'}}>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1rem',fontWeight:800,color:'#fff',textTransform:'uppercase',letterSpacing:'0.5px'}}>One Table. One Team. One Bottom Line.</div>
                </div>
              </div>
            </ScrollReveal>
            {['RUFADEM COMMUNICATIONS exists to help businesses, individuals, government agencies, and non-governmental organisations tell their brand stories in ways that connect and resonate deeply with their target audiences.',
              'Many agencies strive to become the largest in the industry. At RUFADEM, our focus is different. We are driven by the desire to be a respected agency known for the highest standards of quality.',
              'Our commitment is to deliver excellence and build genuine partnerships with our clients — rather than simply pursuing market dominance. Every engagement is a collaboration. Every strategy is built from scratch. Every result is earned.',
              'We architect victories. We build teams ready for battle. We create strategies that do not just compete — they dominate. Fast. Relentless. Unapologetic.'
            ].map((p, i) => (
              <ScrollReveal key={i} variant="up" delay={0.1 + i * 0.06}>
                <p style={{fontSize:'0.95rem',color:'#606062',lineHeight:1.9,marginBottom:20}}>{p}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{padding:'120px 0',background:'#f4f7fb'}}>
        <div className="container">
          <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:14,display:'flex'}}>One Table</span></ScrollReveal>
          <ScrollReveal variant="up" delay={0.08}><h2 className="section-h2" style={{marginBottom:8}}>THE <em>PEOPLE</em><br />BEHIND THE WORK.</h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.15}><p className="section-sub" style={{marginBottom:56}}>A collective of experts, ready to redefine what's possible. Each one at the table for a reason.</p></ScrollReveal>
          <StaggerContainer stagger={0.1} style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20}}>
            {TEAM.map((m) => (
              <StaggerItem key={m.id} variant="scale">
                <motion.div style={{background:'#fff',overflow:'hidden'}} whileHover={{y:-6,boxShadow:'0 20px 60px rgba(0,64,128,0.14)'}} transition={{duration:0.25}}>
                  <div style={{overflow:'hidden',position:'relative'}}>
                    <motion.img src={m.photo} alt={m.name} loading="lazy" style={{width:'100%',height:260,objectFit:'cover',display:'block',objectPosition:'center top'}} whileHover={{scale:1.05}} transition={{duration:0.5}}/>
                    <div style={{position:'absolute',bottom:0,left:0,right:0,background:'#004080',padding:'8px 16px'}}>
                      <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.7)'}}>{m.role}</div>
                    </div>
                  </div>
                  <div style={{padding:20}}>
                    <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.2rem',fontWeight:700,color:'#0a0a0a',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:4}}>{m.name}</div>
                    <div style={{fontSize:'0.72rem',fontWeight:600,color:'#004080',letterSpacing:'1px',textTransform:'uppercase',marginBottom:10}}>{m.role}</div>
                    <p style={{fontSize:'0.78rem',color:'#606062',lineHeight:1.65}}>{m.bio}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <p style={{textAlign:'center',fontSize:'0.75rem',color:'#b0b8c4',fontStyle:'italic',marginTop:24}}>⚙️ Replace team photos and bios with real content before launch</p>
        </div>
      </section>

      {/* Values */}
      <section style={{padding:'80px 0',background:'#fff'}}>
        <div className="container">
          <ScrollReveal variant="up"><span className="eyebrow" style={{marginBottom:14,display:'flex'}}>Our Pillars</span></ScrollReveal>
          <ScrollReveal variant="up" delay={0.08}><h2 className="section-h2" style={{marginBottom:52}}>WHAT DRIVES<br /><em>EVERYTHING</em> WE DO.</h2></ScrollReveal>
          <StaggerContainer stagger={0.08} style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:1,background:'#e0e6ed'}}>
            {VALUES.map((v) => (
              <StaggerItem key={v.n} variant="up">
                <motion.div style={{background:'#fff',padding:'32px 28px',borderTop:'3px solid transparent',height:'100%'}} whileHover={{borderTopColor:'#004080',background:'#e8f0f8',y:-2}} transition={{duration:0.22}}>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'2.8rem',fontWeight:900,color:'#e0e6ed',lineHeight:1,marginBottom:10}}>{v.n}</div>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'1.2rem',fontWeight:700,color:'#0a0a0a',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:8}}>{v.title}</div>
                  <p style={{fontSize:'0.8rem',color:'#606062',lineHeight:1.7}}>{v.text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__inner">
          <ScrollReveal variant="up"><h2>READY TO JOIN<br />THE <em>TABLE?</em></h2></ScrollReveal>
          <ScrollReveal variant="up" delay={0.1}><p>Whether you're a brand ready to grow or talent ready to contribute — there's a seat for you.</p></ScrollReveal>
          <ScrollReveal variant="up" delay={0.2}><div className="cta-band__btns"><MagneticButton><Link to="/book" className="btn btn--white">Start a Project</Link></MagneticButton><MagneticButton><Link to="/careers" className="btn btn--outline-white">Join the Team</Link></MagneticButton></div></ScrollReveal>
        </div>
      </section>
    </>
  )
}
