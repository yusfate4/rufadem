import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'
import MagneticButton from '../components/ui/MagneticButton'
import { SERVICES, CONTACT, IMAGES } from '../data'

const TIMES = ['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM']

export default function Book() {
  const today = new Date().toISOString().split('T')[0]
  return (
    <>
      <section className="page-hero"
        style={{ backgroundImage:`url(${IMAGES.bookBanner})`, backgroundSize:'cover', backgroundPosition:'center' }}>
        <div className="page-hero__inner">
          <motion.div className="page-hero__eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.6,delay:0.3}}>Schedule a Meeting</motion.div>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5,ease:[0.16,1,0.3,1]}}>BOOK A FREE<br/><em>CONSULTATION.</em></motion.h1>
          <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.75}}>30 minutes. No obligation. A real conversation about your brand.</motion.p>
        </div>
      </section>

      <section style={{padding:'clamp(40px,6vw,80px) 0',background:'#fff'}}>
        <div className="container">
          {/* Banner */}
          <ScrollReveal variant="up" delay={0.1}>
            <div style={{position:'relative',overflow:'hidden',borderLeft:'4px solid #004080',marginBottom:'clamp(32px,5vw,52px)'}}>
              <img src={IMAGES.bookBanner} alt="" loading="lazy" style={{width:'100%',height:'clamp(140px,20vw,220px)',objectFit:'cover',filter:'brightness(0.7)'}}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to right,rgba(0,0,0,0.65),transparent)',display:'flex',alignItems:'center',padding:'clamp(20px,4vw,40px)'}}>
                <div>
                  <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.3rem,3.5vw,1.8rem)',fontWeight:900,color:'#fff',textTransform:'uppercase',lineHeight:1.1}}>Your Next Big Move<br/>Starts with a Conversation.</div>
                  <div style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.5)',marginTop:8}}>Free 30-minute consultation · No obligation</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="booking-grid">
            {/* Info panel */}
            <div style={{position:'sticky',top:100}} className="booking-sticky">
              <ScrollReveal variant="up">
                <h2 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.6rem,3.5vw,2rem)',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',lineHeight:1,marginBottom:16}}>
                  YOUR FIRST MEETING<br/>WITH <span style={{color:'#004080'}}>RUFADEM.</span>
                </h2>
                <p style={{fontSize:'0.88rem',color:'#606062',lineHeight:1.8,marginBottom:24}}>30–60 minutes. No obligation. No sales pressure.</p>
              </ScrollReveal>
              {['Fill the Form','We Confirm Within 24hrs','The Consultation','We Get to Work'].map((step,i) => (
                <ScrollReveal key={step} variant="up" delay={0.1+i*0.06}>
                  <div style={{display:'flex',gap:14,paddingBottom:20,borderLeft:'2px solid #e0e6ed',marginLeft:10,paddingLeft:20,position:'relative'}}>
                    <div style={{width:22,height:22,borderRadius:'50%',background:'#004080',color:'#fff',fontSize:'0.62rem',fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',position:'absolute',left:-12,top:0,flexShrink:0}}>{i+1}</div>
                    <div style={{fontSize:'0.78rem',fontWeight:700,color:'#0a0a0a',textTransform:'uppercase',letterSpacing:'0.5px'}}>{step}</div>
                  </div>
                </ScrollReveal>
              ))}
              <div style={{background:'#004080',padding:'clamp(14px,3vw,20px)',marginTop:16}}>
                <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.4)',marginBottom:10}}>Prefer to call directly?</div>
                {CONTACT.phones.map(p=><div key={p} style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(0.9rem,2vw,1.1rem)',fontWeight:700,color:'#fff',marginBottom:4}}>{p}</div>)}
              </div>
            </div>

            {/* Form */}
            <ScrollReveal variant="up" delay={0.15}>
              <form style={{background:'#f4f7fb',padding:'clamp(24px,4vw,40px)',borderTop:'4px solid #004080',display:'flex',flexDirection:'column',gap:0}}
                onSubmit={e=>{e.preventDefault();alert('Booking submitted!')}}>
                <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:'clamp(1.4rem,3vw,1.6rem)',fontWeight:800,color:'#0a0a0a',textTransform:'uppercase',marginBottom:4}}>Book Your Session</h3>
                <p style={{fontSize:'0.78rem',color:'#606062',marginBottom:24}}>All fields marked * are required.</p>

                {/* 01 Details */}
                <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#004080',margin:'0 0 12px',paddingBottom:6,borderBottom:'1px solid #e0e6ed'}}>01 — Your Details</div>
                <div className="form-row-2" style={{marginBottom:16}}>
                  {[['Full Name *','text','Your full name'],['Company / Brand','text','Your brand']].map(([l,t,p]) => (
                    <label key={l} style={{display:'flex',flexDirection:'column',gap:6}}>
                      <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>{l}</span>
                      <input type={t} placeholder={p} required={l.includes('*')}/>
                    </label>
                  ))}
                </div>
                <div className="form-row-2" style={{marginBottom:20}}>
                  {[['Email *','email','your@email.com'],['Phone *','tel','+234 000 000 0000']].map(([l,t,p]) => (
                    <label key={l} style={{display:'flex',flexDirection:'column',gap:6}}>
                      <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>{l}</span>
                      <input type={t} placeholder={p} required/>
                    </label>
                  ))}
                </div>

                {/* 02 Service */}
                <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#004080',margin:'0 0 12px',paddingBottom:6,borderBottom:'1px solid #e0e6ed'}}>02 — Service Needed</div>
                <label style={{display:'flex',flexDirection:'column',gap:6,marginBottom:16}}>
                  <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Service of Interest *</span>
                  <select required>
                    <option value="">Select a service</option>
                    {SERVICES.map(s=><option key={s.slug}>{s.title}</option>)}
                    <option>Not sure — full consultation</option>
                  </select>
                </label>
                <label style={{display:'flex',flexDirection:'column',gap:6,marginBottom:20}}>
                  <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Brief About Your Project *</span>
                  <textarea required rows={3} placeholder="What are you trying to achieve?" style={{resize:'vertical'}}/>
                </label>

                {/* 03 Schedule */}
                <div style={{fontSize:'0.6rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#004080',margin:'0 0 12px',paddingBottom:6,borderBottom:'1px solid #e0e6ed'}}>03 — Preferred Schedule</div>
                <div className="form-row-2" style={{marginBottom:16}}>
                  <label style={{display:'flex',flexDirection:'column',gap:6}}>
                    <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Preferred Date *</span>
                    <input type="date" min={today} required/>
                  </label>
                  <label style={{display:'flex',flexDirection:'column',gap:6}}>
                    <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Preferred Time *</span>
                    <select required><option value="">Select time</option>{TIMES.map(t=><option key={t}>{t}</option>)}</select>
                  </label>
                </div>
                <div className="form-row-2" style={{marginBottom:20}}>
                  <label style={{display:'flex',flexDirection:'column',gap:6}}>
                    <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>Meeting Format *</span>
                    <select required>
                      <option value="">How should we meet?</option>
                      {['Video Call (Google Meet / Zoom)','Phone Call','In-Person (Lagos)','WhatsApp Call'].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </label>
                  <label style={{display:'flex',flexDirection:'column',gap:6}}>
                    <span style={{fontSize:'0.62rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'#0a0a0a'}}>How Did You Hear About Us?</span>
                    <select>
                      <option value="">Select an option</option>
                      {['Google Search','Instagram','LinkedIn','Twitter/X','Referral','Word of mouth','Other'].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </label>
                </div>

                <MagneticButton>
                  <motion.button type="submit" whileHover={{scale:1.01}} whileTap={{scale:0.99}}
                    style={{background:'#004080',color:'#fff',padding:'clamp(12px,2.5vw,16px) 28px',width:'100%',fontSize:'0.82rem',fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',border:'none',cursor:'none',marginTop:8}}>
                    📅 Book My Consultation →
                  </motion.button>
                </MagneticButton>
                <p style={{fontSize:'0.7rem',color:'#b0b8c4',textAlign:'center',marginTop:12,lineHeight:1.6}}>By submitting you agree to be contacted by the RUFADEM team.</p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
