import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { useEmailJS } from '../hooks/useEmailJS'
import { CONTACT, IMAGES } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name:'', location:'', email:'', phone:'', project:'' })
  const { send, status } = useEmailJS('template_contact')
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const [formStart] = useState(Date.now())

  const handleSubmit = async e => {
    e.preventDefault()
    // Bot detection: reject if submitted in < 3 seconds
    if (Date.now() - formStart < 3000) return
    // Honeypot: reject if hidden field was filled
    const hp = e.target.querySelector('[name="website"]')
    if (hp && hp.value) return
    await send({ ...form, fullName: form.name })
  }

  return (
    <>
      <section className="page-hero"
        style={{ backgroundImage:`url(${IMAGES.contactBanner})`, backgroundSize:'cover', backgroundPosition:'center' }}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.3}}>Get in Touch</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5,ease:[0.16,1,0.3,1]}}>THIS IS WHERE<br/><em>WINNING</em><br/>BEGINS.</motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.75}}>Campaigns do not win on hope. Let's talk about yours.</motion.p>
        </div>
      </section>

      <section style={{padding:'80px 0',background:'#fff'}}>
        <div className="container">
          <div className="rfd-contact-grid">
            {/* Contact info */}
            <div>
              <ScrollReveal variant="up">
                <h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'2.4rem',fontWeight:800,textTransform:'uppercase',lineHeight:1,marginBottom:8}}>
                  LET'S GET<br/>TO <span style={{color:'#004080'}}>WORK.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal variant="up" delay={0.1}>
                <p style={{fontSize:'0.88rem',color:'#606062',lineHeight:1.8,marginBottom:36}}>If you're reaching out, it's because what's ahead matters and you're ready to make it count.</p>
              </ScrollReveal>
              {[
                {icon:'📞',label:'Phone',vals:CONTACT.phones,href:v=>`tel:${v.replace(/\s/g,'')}`},
                {icon:'✉️',label:'Email',vals:[CONTACT.email],href:v=>`mailto:${v}`},
                {icon:'🌐',label:'Website',vals:[CONTACT.website],href:()=>`https://${CONTACT.website}`},
              ].map(({icon,label,vals,href}) => (
                <ScrollReveal key={label} variant="up" delay={0.15}>
                  <div style={{display:'flex',alignItems:'flex-start',gap:14,marginBottom:20}}>
                    <div style={{width:42,height:42,background:'#004080',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',flexShrink:0}}>
                      {icon}
                    </div>
                    <div>
                      <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#b0b8c4',marginBottom:3}}>{label}</div>
                      {vals.map(v => <a key={v} href={href(v)} style={{fontSize:'0.88rem',fontWeight:500,color:'#0a0a0a',display:'block',textDecoration:'none'}}>{v}</a>)}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
              <ScrollReveal variant="up" delay={0.2}>
                <div style={{overflow:'hidden',marginTop:24,borderLeft:'4px solid #004080'}}>
                  <img src={IMAGES.contactBanner} alt="" loading="lazy" style={{width:'100%',height:160,objectFit:'cover',display:'block',opacity:0.75}}/>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="up" delay={0.25}>
                <div style={{background:'#004080',padding:20,display:'flex',alignItems:'center',gap:14}}>
                  <div style={{width:48,height:48,borderRadius:'50%',background:'rgba(255,255,255,0.15)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Barlow Condensed',sans-serif",fontWeight:800,color:'#fff',fontSize:'1.1rem',flexShrink:0}}>Y</div>
                  <div>
                    <div style={{fontSize:'0.85rem',fontWeight:700,color:'#fff'}}>Yusuf Ishola</div>
                    <div style={{fontSize:'0.62rem',fontWeight:600,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,0.5)',marginTop:2}}>Head of IT — Digital Enquiries</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <ScrollReveal variant="up" delay={0.1}>
              <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:16}}>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="form-grid-2">
                  <label style={FL}>
                    <span style={FLS}>Full Name *</span>
                    <input type="text" placeholder="Your full name" required value={form.name} onChange={set('name')}/>
                  </label>
                  <label style={FL}>
                    <span style={FLS}>Location *</span>
                    <input type="text" placeholder="City, Country" required value={form.location} onChange={set('location')}/>
                  </label>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="form-grid-2">
                  <label style={FL}>
                    <span style={FLS}>Email Address *</span>
                    <input type="email" placeholder="your@email.com" required value={form.email} onChange={set('email')}/>
                  </label>
                  <label style={FL}>
                    <span style={FLS}>Phone Number</span>
                    <input type="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={set('phone')}/>
                  </label>
                </div>
                <label style={FL}>
                  <span style={FLS}>Project Overview *</span>
                  <textarea required rows={5} placeholder="Tell us about your brand, goals, timeline, and what you need from RUFADEM..." value={form.project} onChange={set('project')} style={{resize:'vertical'}}/>
                </label>

                <MagneticButton>
                  <motion.button type="submit" disabled={status==='sending'}
                    whileHover={status!=='sending'?{scale:1.01}:{}}
                    whileTap={status!=='sending'?{scale:0.99}:{}}
                    style={{background:status==='success'?'#16a34a':status==='error'?'#dc2626':'#004080',color:'#fff',padding:15,width:'100%',fontSize:'0.78rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',border:'none',marginTop:8,opacity:status==='sending'?0.75:1,transition:'background .3s'}}>
                    {status==='sending' ? '⏳ Sending...' : status==='success' ? '✅ Message Sent! We\'ll reply within 24hrs' : status==='error' ? '❌ Failed — Try WhatsApp instead' : 'Send Message — Let\'s Win Together →'}
                  </motion.button>
                </MagneticButton>

                <p style={{fontSize:'0.72rem',color:'#b0b8c4',textAlign:'center',lineHeight:1.6}}>
                  Or reach us directly: <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{color:'#25d366',fontWeight:600}}>WhatsApp us</a>
                </p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}

const FL = { display:'flex', flexDirection:'column', gap:6 }
const FLS = { fontSize:'0.62rem', fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:'#0a0a0a' }
