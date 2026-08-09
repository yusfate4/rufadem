import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LOGOS, NAV_LINKS, CONTACT, SERVICES, SOCIAL_LINKS } from '../../data'
import { StaggerContainer, StaggerItem } from '../ui/ScrollReveal'

const Icons = {
  LinkedIn: ()=><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  Instagram: ()=><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>,
  Twitter:   ()=><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  Facebook:  ()=><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
}

export default function Footer() {
  return (
    <footer style={{background:'#0a0a0a',padding:'clamp(44px,8vw,72px) 0 24px',borderTop:'1px solid rgba(255,255,255,.05)'}}>
      <div style={{maxWidth:1240,margin:'0 auto',padding:'0 var(--g, 16px)'}}>
        {/* KEY: layout in CSS class ONLY — no inline gridTemplateColumns */}
        <StaggerContainer stagger={.1} delay={.1} className="rfd-footer-grid">
          {/* Brand */}
          <StaggerItem variant="up">
            <img src={LOGOS.white} alt="RUFADEM" style={{height:40,marginBottom:12,opacity:.85}} loading="lazy"/>
            <p style={{fontFamily:"'Barlow Condensed',sans-serif",fontStyle:'italic',fontSize:'.9rem',color:'rgba(255,255,255,.3)',marginBottom:18,lineHeight:1.5}}>...build your dream to taste of no comparison</p>
            <div style={{fontSize:'.56rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,.2)',marginBottom:10}}>Follow Us</div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
              {SOCIAL_LINKS.map(link=>{
                const Icon = Icons[link.name]
                return (
                  <motion.a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                    style={{width:32,height:32,border:'1px solid rgba(255,255,255,.12)',display:'flex',alignItems:'center',justifyContent:'center',color:'rgba(255,255,255,.4)',textDecoration:'none',transition:'all .18s'}}
                    title={link.name}
                    whileHover={{background:link.color,borderColor:link.color,color:'#fff',y:-2}}>
                    {Icon&&<Icon/>}
                  </motion.a>
                )
              })}
            </div>
          </StaggerItem>

          {/* Services */}
          <StaggerItem variant="up">
            <h4 style={{fontSize:'.56rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,.25)',marginBottom:16}}>Services</h4>
            <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:10}}>
              {SERVICES.slice(0,6).map(s=>(
                <li key={s.slug}>
                  <motion.div whileHover={{x:4}}><Link to="/services" style={{color:'rgba(255,255,255,.4)',textDecoration:'none',fontSize:'.78rem',display:'block',transition:'color .18s'}}>{s.title}</Link></motion.div>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Company */}
          <StaggerItem variant="up">
            <h4 style={{fontSize:'.56rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,.25)',marginBottom:16}}>Company</h4>
            <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:10}}>
              {NAV_LINKS.map(({label,path})=>(
                <li key={path}><motion.div whileHover={{x:4}}><Link to={path} style={{color:'rgba(255,255,255,.4)',textDecoration:'none',fontSize:'.78rem',display:'block'}}>{label}</Link></motion.div></li>
              ))}
              <li><motion.div whileHover={{x:4}}><Link to="/book" style={{color:'rgba(0,164,128,.75)',textDecoration:'none',fontSize:'.78rem',display:'block'}}>📅 Book Consultation</Link></motion.div></li>
            </ul>
          </StaggerItem>

          {/* Contact */}
          <StaggerItem variant="up">
            <h4 style={{fontSize:'.56rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,.25)',marginBottom:16}}>Contact</h4>
            <div style={{display:'flex',flexDirection:'column',gap:14}}>
              {[
                {icon:'📞',label:'Phone',vals:CONTACT.phones,href:v=>`tel:${v.replace(/\s/g,'')}`},
                {icon:'✉️',label:'Email',vals:[CONTACT.email],href:v=>`mailto:${v}`},
                {icon:'🌐',label:'Website',vals:[CONTACT.website],href:()=>`https://${CONTACT.website}`},
              ].map(({icon,label,vals,href})=>(
                <div key={label} style={{display:'flex',alignItems:'flex-start',gap:10}}>
                  <div style={{width:26,height:26,background:'rgba(0,64,128,.28)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'.68rem',flexShrink:0}}>{icon}</div>
                  <div>
                    <div style={{fontSize:'.54rem',fontWeight:600,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,.2)',marginBottom:2}}>{label}</div>
                    {vals.map(v=><a key={v} href={href(v)} style={{fontSize:'.76rem',color:'rgba(255,255,255,.45)',display:'block',textDecoration:'none',marginBottom:2}}>{v}</a>)}
                  </div>
                </div>
              ))}
            </div>
            <motion.a href={`https://wa.me/${CONTACT.whatsapp}?text=Hello RUFADEM!`} target="_blank" rel="noopener noreferrer"
              style={{display:'flex',alignItems:'center',gap:8,background:'#075e54',border:'1px solid #128c5a',color:'rgba(255,255,255,.8)',padding:'8px 12px',fontSize:'.7rem',fontWeight:600,textDecoration:'none',marginTop:14,transition:'all .18s'}}
              whileHover={{background:'#128c5a',y:-2}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </motion.a>
          </StaggerItem>
        </StaggerContainer>

        <div style={{borderTop:'1px solid rgba(255,255,255,.06)',paddingTop:18,display:'flex',justifyContent:'space-between',alignItems:'center',gap:14,flexWrap:'wrap'}}>
          <span style={{fontSize:'.68rem',color:'rgba(255,255,255,.2)'}}>© {new Date().getFullYear()} RUFADEM Communications Ltd.</span>
          <span style={{fontSize:'.58rem',fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,.15)'}}>One Table · One Team · One Bottom Line</span>
        </div>
      </div>
    </footer>
  )
}
