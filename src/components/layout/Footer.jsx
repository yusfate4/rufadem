import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LOGOS, NAV_LINKS, CONTACT, SERVICES, SOCIAL_LINKS } from '../../data'
import { StaggerContainer, StaggerItem } from '../ui/ScrollReveal'

// Real SVG icons
const SocialIcons = {
  LinkedIn: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  Instagram: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  ),
  Twitter: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Facebook: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    </svg>
  ),
}

const iconMap = { LinkedIn: SocialIcons.LinkedIn, Instagram: SocialIcons.Instagram, Twitter: SocialIcons.Twitter, Facebook: SocialIcons.Facebook }

export default function Footer() {
  return (
    <footer style={S.footer}>
      <div style={S.inner}>
        <StaggerContainer stagger={0.1} delay={0.1} style={S.grid} className="footer-grid">

          {/* Brand col */}
          <StaggerItem variant="up">
            <img src={LOGOS.white} alt="RUFADEM Communications" style={{height:42,marginBottom:14,opacity:0.85}} loading="lazy"/>
            <p style={S.tagline}>...build your dream to taste of no comparison</p>
            <div style={{fontSize:'0.58rem',fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.2)',marginBottom:12}}>Follow Us</div>
            <div style={S.socials}>
              {SOCIAL_LINKS.map(link => {
                const Icon = iconMap[link.name]
                return (
                  <motion.a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                    style={S.socialBtn} title={link.name}
                    whileHover={{background:link.color,borderColor:link.color,color:'#fff',y:-3}}
                    transition={{duration:0.18}}>
                    {Icon && <Icon/>}
                  </motion.a>
                )
              })}
            </div>
          </StaggerItem>

          {/* Services col */}
          <StaggerItem variant="up">
            <h4 style={S.colTitle}>Services</h4>
            <ul style={S.linkList}>
              {SERVICES.slice(0,6).map(s => (
                <li key={s.slug}>
                  <motion.div whileHover={{x:4,color:'rgba(255,255,255,0.75)'}}>
                    <Link to="/services" style={S.footerLink}>{s.title}</Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Company col */}
          <StaggerItem variant="up">
            <h4 style={S.colTitle}>Company</h4>
            <ul style={S.linkList}>
              {NAV_LINKS.map(({label,path}) => (
                <li key={path}>
                  <motion.div whileHover={{x:4,color:'rgba(255,255,255,0.75)'}}>
                    <Link to={path} style={S.footerLink}>{label}</Link>
                  </motion.div>
                </li>
              ))}
              <li><motion.div whileHover={{x:4,color:'rgba(255,255,255,0.75)'}}><Link to="/book" style={{...S.footerLink,color:'rgba(0,164,128,0.8)'}}>📅 Book Consultation</Link></motion.div></li>
            </ul>
          </StaggerItem>

          {/* Contact col */}
          <StaggerItem variant="up">
            <h4 style={S.colTitle}>Contact</h4>
            <div style={{display:'flex',flexDirection:'column',gap:16}}>
              {[{icon:'📞',label:'Phone',vals:CONTACT.phones,href:(v)=>`tel:${v.replace(/\s/g,'')}`},
                {icon:'✉️',label:'Email',vals:[CONTACT.email],href:(v)=>`mailto:${v}`},
                {icon:'🌐',label:'Website',vals:[CONTACT.website],href:()=>`https://${CONTACT.website}`}
              ].map(({icon,label,vals,href}) => (
                <div key={label} style={{display:'flex',alignItems:'flex-start',gap:10}}>
                  <div style={S.contactIcon}>{icon}</div>
                  <div>
                    <div style={S.contactLabel}>{label}</div>
                    {vals.map(v => <a key={v} href={href(v)} style={S.contactVal}>{v}</a>)}
                  </div>
                </div>
              ))}
            </div>
            {/* WhatsApp */}
            <motion.a href={`https://wa.me/${CONTACT.whatsapp}?text=Hello RUFADEM, I'd like to know more about your services.`}
              target="_blank" rel="noopener noreferrer"
              style={S.waBtn}
              whileHover={{background:'#128c5a',borderColor:'#128c5a',y:-2}}
              transition={{duration:0.18}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </motion.a>
          </StaggerItem>
        </StaggerContainer>

        <div style={S.bottom}>
          <span style={S.copy}>© {new Date().getFullYear()} RUFADEM Communications Ltd. All rights reserved.</span>
          <span style={S.slogan}>One Table · One Team · One Bottom Line</span>
        </div>
      </div>
    </footer>
  )
}

const S = {
  footer:{background:'#0a0a0a',padding:'72px 0 24px',borderTop:'1px solid rgba(255,255,255,0.05)'},
  inner:{maxWidth:1240,margin:'0 auto',padding:'0 48px'},
  grid:{display:'grid',gridTemplateColumns:'1.8fr 1fr 1fr 1.2fr',gap:52,marginBottom:52},
  tagline:{fontFamily:"'Barlow Condensed',sans-serif",fontStyle:'italic',fontSize:'0.92rem',color:'rgba(255,255,255,0.3)',marginBottom:20,lineHeight:1.5},
  socials:{display:'flex',gap:8,flexWrap:'wrap'},
  socialBtn:{width:34,height:34,border:'1px solid rgba(255,255,255,0.12)',display:'flex',alignItems:'center',justifyContent:'center',color:'rgba(255,255,255,0.4)',textDecoration:'none',transition:'all .18s'},
  colTitle:{fontSize:'0.58rem',fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:'rgba(255,255,255,0.25)',marginBottom:18},
  linkList:{listStyle:'none',display:'flex',flexDirection:'column',gap:11},
  footerLink:{color:'rgba(255,255,255,0.4)',textDecoration:'none',fontSize:'0.8rem',display:'block',transition:'color .18s'},
  contactIcon:{width:28,height:28,background:'rgba(0,64,128,0.28)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.72rem',flexShrink:0},
  contactLabel:{fontSize:'0.56rem',fontWeight:600,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,0.2)',marginBottom:3},
  contactVal:{fontSize:'0.78rem',color:'rgba(255,255,255,0.45)',display:'block',textDecoration:'none',marginBottom:2},
  waBtn:{display:'flex',alignItems:'center',gap:8,background:'#075e54',border:'1px solid #128c5a',color:'rgba(255,255,255,0.8)',padding:'9px 14px',fontSize:'0.72rem',fontWeight:600,letterSpacing:'0.5px',textDecoration:'none',marginTop:16,transition:'all .18s'},
  bottom:{borderTop:'1px solid rgba(255,255,255,0.06)',paddingTop:20,display:'flex',justifyContent:'space-between',alignItems:'center',gap:16,flexWrap:'wrap'},
  copy:{fontSize:'0.7rem',color:'rgba(255,255,255,0.2)'},
  slogan:{fontSize:'0.6rem',fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,0.15)'},
}
