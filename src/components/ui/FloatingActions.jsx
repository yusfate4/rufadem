import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT } from '../../data'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const [tip, setTip] = useState(false)

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', fn, { passive:true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      {/* ── Desktop cluster — bottom RIGHT ── */}
      <div className="rfd-float-desktop" style={{ position:'fixed', bottom:24, right:20, flexDirection:'column', alignItems:'flex-end', gap:10, zIndex:800 }}>
        {/* WhatsApp */}
        <div style={{ position:'relative' }}
          onMouseEnter={()=>setTip(true)} onMouseLeave={()=>setTip(false)}>
          <AnimatePresence>
            {tip && (
              <motion.div initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:10}}
                style={{position:'absolute',right:'calc(100% + 10px)',top:'50%',transform:'translateY(-50%)',background:'#0a0a0a',color:'#fff',padding:'6px 12px',fontSize:'.7rem',fontWeight:600,whiteSpace:'nowrap',border:'1px solid rgba(255,255,255,.1)',pointerEvents:'none'}}>
                Chat on WhatsApp
              </motion.div>
            )}
          </AnimatePresence>
          <motion.a href={`https://wa.me/${CONTACT.whatsapp}?text=Hello RUFADEM!`}
            target="_blank" rel="noopener noreferrer"
            style={{width:52,height:52,borderRadius:'50%',background:'#25d366',display:'flex',alignItems:'center',justifyContent:'center',textDecoration:'none',position:'relative',boxShadow:'0 4px 20px rgba(37,211,102,.4)'}}
            whileHover={{scale:1.1}} whileTap={{scale:.95}}
            animate={{y:[0,-5,0]}} transition={{y:{duration:2.5,repeat:Infinity,ease:'easeInOut'},scale:{duration:.18}}}
            title="WhatsApp us">
            <WaIcon/><span style={{position:'absolute',inset:-4,borderRadius:'50%',border:'2px solid rgba(37,211,102,.4)',animation:'waPulse 2s ease-in-out infinite'}}/>
          </motion.a>
        </div>
        {/* Scroll to top */}
        <AnimatePresence>
          {showTop && (
            <motion.button initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.7}}
              onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
              style={{width:42,height:42,background:'#004080',border:'none',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 16px rgba(0,64,128,.35)',transition:'background .2s'}}
              whileHover={{scale:1.08,background:'#002f60'}} whileTap={{scale:.95}} title="Back to top">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M18 15l-6-6-6 6"/></svg>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobile sticky bar — REMI chat moved ABOVE the bar ──
          The AI chat toggle on mobile is inside this bar (4th button)
          so it doesn't fight with the floating chat button */}
      <div className="rfd-mobile-bar" style={{ background:'#0a0a0a', borderTop:'1px solid rgba(255,255,255,.08)' }}>
        <a href={`tel:${CONTACT.phones[0].replace(/\s/g,'')}`} style={mBtn('#0a0a0a')}>
          <PhoneIcon/>
          <span style={mLabel}>Call</span>
        </a>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" style={mBtn('#075e54')}>
          <WaIcon size={15}/>
          <span style={mLabel}>WhatsApp</span>
        </a>
        <Link to="/book" style={mBtn('#004080',1.6)}>
          <CalIcon/>
          <span style={mLabel}>Book Free</span>
        </Link>
        {/* REMI AI opens the chat (dispatches custom event to AIChat component) */}
        <button
          onClick={()=>window.dispatchEvent(new CustomEvent('rfd-open-chat'))}
          style={{...mBtn('#1a1a1a'), border:'none'}}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
          <span style={mLabel}>REMI AI</span>
        </button>
      </div>
    </>
  )
}

const mLabel = { fontSize:'.6rem', fontWeight:600, letterSpacing:'.3px', marginTop:2 }
const mBtn = (bg, flex=1) => ({ flex, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:3, background:bg, color:'#fff', textDecoration:'none', padding:'4px 0', borderRight:'1px solid rgba(255,255,255,.06)', minWidth:0 })
function WaIcon({size=22}){ return <svg width={size} height={size} viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> }
function PhoneIcon(){ return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 12a19.79 19.79 0 01-3.07-8.67A2 2 0 012.88 1.18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg> }
function CalIcon(){ return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> }
