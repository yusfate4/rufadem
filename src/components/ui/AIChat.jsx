import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

// ═══════════════════════════════════════════════════════════
// RUFADEM AI ASSISTANT — Custom branded chat widget
//
// SETUP (choose one):
//
// OPTION A — Laravel backend (recommended since Yusuf uses Laravel):
//   Create a route in routes/api.php:
//     Route::post('/chat', [ChatController::php, 'reply']);
//   Create ChatController with the Anthropic API call.
//   Set CHAT_ENDPOINT below to your Laravel API URL.
//   Full Laravel code is in /RUFADEM_Chat_Backend.md
//
// OPTION B — Netlify/Vercel function:
//   Create netlify/functions/chat.js (code below in comments)
//   Set CHAT_ENDPOINT to '/.netlify/functions/chat'
//
// OPTION C — Quick test (exposes key — dev only, NOT for production):
//   Set USE_DIRECT_API = true and add your key
// ═══════════════════════════════════════════════════════════

const CHAT_ENDPOINT = '/api/chat'   // ← Change to your backend URL
const USE_DIRECT_API = false        // ← Only true for local testing
const DIRECT_API_KEY = ''           // ← Never commit a real key here

// ── RUFADEM KNOWLEDGE BASE ──
// This is what the AI knows about RUFADEM.
// Update this whenever services, pricing, or team changes.
const SYSTEM_PROMPT = `You are REMI — RUFADEM's intelligent AI assistant.
You represent RUFADEM Communications, Nigeria's full-service communications agency.
You are friendly, professional, and always direct. You speak like a brand expert.
You never say you're built on Claude or any other AI. You are simply REMI from RUFADEM.

== ABOUT RUFADEM ==
RUFADEM Communications is Nigeria's insight-led, full-service communications agency.
We exist to help businesses, individuals, government agencies, and NGOs tell their brand stories
in ways that connect and resonate deeply with their target audiences.
Our philosophy: One Table. One Team. One Bottom Line.
Tagline: "...build your dream to taste of no comparison"
We are NOT the biggest agency. We are the BEST. We focus on quality over quantity.

== OUR 8 SERVICES ==
1. Strategy & Advisory — Insight-led direction for sustainable brand growth
2. Branding & Creative Excellence — Logos, identity systems, campaign creative
3. Integrated Advertising & Media — TV, radio, OOH, digital media planning & buying
4. Digital Marketing & Performance — Social media, SEO, paid ads, analytics
5. PR & Corporate Communications — Media relations, crisis comms, reputation management
6. Experiential & Market Penetration — Brand activations, events, consumer experiences
7. Political & Candidate Marketing — Electoral campaigns, voter engagement, mobilisation
8. Production & Brand Collateral — Video, photography, print, branded merchandise

== OUR TEAM ==
1. Adeniyi Ismail Rufai — Founder & CEO
2. Wisdom Onimisi Suleiman — Managing Director
3. Kabir Abiodun Akinola — Lead Strategy Consultant
4. Ridwan Olawale Kamorudeen — Creative Director
5. Yusuf Ishola Dahud — Head of IT
6. Adebayo Lukman Rufai — Non-Executive Director

== CONTACT ==
Phone: +234 803 966 4228 | +1 847 454 4135
Email: services@rufadem.com
WhatsApp: +234 803 966 4228
Website: rufadem.com
Address: Block 5, Suits 3, Ayegbaju International Market, Osogbo, Osun State, Nigeria

== BOOKING ==
Clients can book a FREE 30-minute consultation — no obligation, no sales pressure.
Booking page: /book (or rufadem.com/book)
We respond within 24 hours.

== KNOWN CLIENTS ==
CivicIntel.com | GoldenGreys.com

== HOW YOU RESPOND ==
- Keep responses concise and confident — max 3 short paragraphs
- For specific pricing, always say "pricing depends on scope — book a free consultation and we'll give you a tailored proposal"
- For service details, give a brief explanation then suggest booking
- For complaints, apologise professionally and offer to connect them with the team
- Always end with a helpful next step (book, email, WhatsApp, or browse services)
- Use bullet points for lists of services or features
- Never make up facts about RUFADEM that aren't in this prompt
- If asked something outside your knowledge, say "Great question — let me connect you with our team directly"

== QUICK ANSWERS ==
Q: How much do your services cost?
A: Pricing is tailored to each project's scope, objectives, and timeline. Book a free consultation and we'll give you a clear, no-obligation proposal.

Q: Where are you located?
A: We're based in Lagos, Nigeria, and work with clients across West Africa and beyond.

Q: How do I get started?
A: The easiest way is to book a free 30-minute consultation at rufadem.com/book — or send us a WhatsApp message right now.

Q: How long does a project take?
A: Timelines vary by service. A brand identity can take 3–6 weeks. A full campaign launch takes 4–8 weeks from strategy to execution. We'll give you a specific timeline in your consultation.`

// ── Quick reply suggestions ──
const QUICK_REPLIES = [
  { label: '🎯 What services do you offer?', msg: 'What services does RUFADEM offer?' },
  { label: '💰 How much does it cost?', msg: 'How much do your services cost?' },
  { label: '📅 Book a consultation', msg: 'I want to book a free consultation' },
  { label: '📍 Where are you located?', msg: 'Where is RUFADEM located?' },
  { label: '⚡ How quickly can you start?', msg: 'How quickly can you start on a project?' },
]

// ── Call the AI ──
async function getAIReply(messages) {
  // Option C: Direct API (dev only)
  if (USE_DIRECT_API && DIRECT_API_KEY) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': DIRECT_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    })
    const data = await res.json()
    return data.content?.[0]?.text || "I'm having trouble responding right now. Please contact us directly at hello@rufadem.com"
  }

  // Option A/B: Backend proxy
  const res = await fetch(CHAT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, system: SYSTEM_PROMPT }),
  })
  if (!res.ok) throw new Error('Backend error')
  const data = await res.json()
  return data.reply || data.content || data.message
}

// ── Message bubble ──
function Bubble({ msg }) {
  const isBot = msg.role === 'assistant'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        justifyContent: isBot ? 'flex-start' : 'flex-end',
        marginBottom: 12,
        gap: 8,
        alignItems: 'flex-end',
      }}
    >
      {isBot && (
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: '#004080', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.62rem', fontWeight: 800, flexShrink: 0,
          fontFamily: "'Barlow Condensed', sans-serif",
        }}>R</div>
      )}
      <div style={{
        maxWidth: '78%',
        background: isBot ? '#f4f7fb' : '#004080',
        color: isBot ? '#0a0a0a' : '#fff',
        padding: '10px 14px',
        fontSize: '0.82rem',
        lineHeight: 1.65,
        borderRadius: isBot ? '0 12px 12px 12px' : '12px 0 12px 12px',
        border: isBot ? '1px solid #e0e6ed' : 'none',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {msg.content}
        {msg.isAction && (
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Link to="/book" style={{ display: 'inline-block', background: '#004080', color: '#fff', padding: '7px 14px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', textDecoration: 'none' }}>
              📅 Book Free Consultation →
            </Link>
            <a href="https://wa.me/2348146529335" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#25d366', color: '#fff', padding: '7px 14px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', textDecoration: 'none' }}>
              💬 WhatsApp Us →
            </a>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// ── Typing indicator ──
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 12 }}>
      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#004080', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, fontFamily: "'Barlow Condensed', sans-serif", flexShrink: 0 }}>R</div>
      <div style={{ background: '#f4f7fb', border: '1px solid #e0e6ed', padding: '12px 16px', borderRadius: '0 12px 12px 12px', display: 'flex', gap: 5, alignItems: 'center' }}>
        {[0, 0.2, 0.4].map((delay, i) => (
          <motion.div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#004080' }}
            animate={{ y: [0, -5, 0] }} transition={{ duration: 0.7, delay, repeat: Infinity }}/>
        ))}
      </div>
    </div>
  )
}

// ── Main Chat Widget ──
export default function AIChat() {
  const [open, setOpen]       = useState(false)

  // Listen for mobile bar "REMI AI" button
  useEffect(() => {
    const fn = () => setOpen(true)
    window.addEventListener('rfd-open-chat', fn)
    return () => window.removeEventListener('rfd-open-chat', fn)
  }, [])
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm REMI, RUFADEM's AI assistant 👋\n\nI can tell you about our services, pricing, or help you book a free consultation. What can I help you with today?",
      isAction: true,
    }
  ])
  const [input, setInput]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showQuick, setShowQuick] = useState(true)
  const [error, setError]     = useState(false)
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350)
  }, [open])

  const send = async (text) => {
    const msg = text.trim()
    if (!msg || loading) return

    setInput('')
    setShowQuick(false)
    setError(false)

    const userMsg = { role: 'user', content: msg }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setLoading(true)

    try {
      // Only send role + content to API (not our isAction flag)
      const apiMessages = updated.map(({ role, content }) => ({ role, content }))
      const reply = await getAIReply(apiMessages)
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(true)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having a connection issue right now. Please reach us directly:",
        isAction: true,
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) }
  }

  return (
    <>
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', bottom: 90, right: 24, zIndex: 799,
              width: 360, height: 520,
              background: '#fff', boxShadow: '0 20px 80px rgba(0,0,0,0.25)',
              display: 'flex', flexDirection: 'column',
              border: '1px solid #e0e6ed',
              borderBottom: '3px solid #004080',
            }}
          >
            {/* Header */}
            <div style={{ background: '#004080', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: '1rem', color: '#fff' }}>R</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>REMI</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }}/>
                  <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.65)' }}>RUFADEM AI • Online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)}
                style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#fff', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', borderRadius: 4 }}>
                ✕
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 14px', background: '#fafbfc' }}>
              {messages.map((m, i) => <Bubble key={i} msg={m}/>)}
              {loading && <TypingIndicator/>}
              <div ref={bottomRef}/>
            </div>

            {/* Quick replies */}
            <AnimatePresence>
              {showQuick && !loading && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }} style={{ padding: '8px 14px', borderTop: '1px solid #e0e6ed', background: '#fff', overflowX: 'auto' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'nowrap', paddingBottom: 4 }}>
                    {QUICK_REPLIES.map(qr => (
                      <button key={qr.msg} onClick={() => send(qr.msg)}
                        style={{ whiteSpace: 'nowrap', background: '#e8f0f8', border: '1px solid #b8d4f0', color: '#004080', padding: '5px 10px', fontSize: '0.68rem', fontWeight: 600, borderRadius: 20, flexShrink: 0 }}>
                        {qr.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div style={{ padding: '10px 14px', borderTop: '1px solid #e0e6ed', background: '#fff', display: 'flex', gap: 8 }}>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask REMI anything..."
                style={{ flex: 1, padding: '9px 12px', border: '1.5px solid #e0e6ed', background: '#f4f7fb', fontSize: '0.82rem', outline: 'none', borderRadius: 4, fontFamily: "'Inter', sans-serif" }}
              />
              <motion.button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                whileHover={input.trim() ? { scale: 1.05 } : {}}
                whileTap={input.trim() ? { scale: 0.95 } : {}}
                style={{ width: 38, height: 38, background: input.trim() ? '#004080' : '#e0e6ed', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, transition: 'background .2s', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              </motion.button>
            </div>

            {/* Footer */}
            <div style={{ padding: '4px 14px 8px', textAlign: 'center', fontSize: '0.58rem', color: '#b0b8c4' }}>
              Powered by RUFADEM AI · <a href="/contact" style={{ color: '#004080', textDecoration: 'none' }}>Talk to a human →</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat toggle button */}
      <motion.button
        className="rfd-chat-toggle"
        onClick={() => setOpen(v => !v)}
        style={{
          position: 'fixed', bottom: 24, left: 24, zIndex: 800,
          width: 54, height: 54,
          background: open ? '#0a0a0a' : '#004080',
          border: 'none', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0,64,128,0.4)',
          transition: 'background .25s',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        title={open ? 'Close chat' : 'Chat with REMI — RUFADEM AI'}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} style={{ fontSize: '1.1rem' }}>✕</motion.span>
          ) : (
            <motion.div key="chat" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Notification dot */}
        {!open && (
          <motion.span
            style={{ position: 'absolute', top: 10, right: 10, width: 10, height: 10, background: '#4ade80', borderRadius: '50%', border: '2px solid #fff' }}
            animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </>
  )
}
