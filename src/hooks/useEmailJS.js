/**
 * RUFADEM — EmailJS Integration Hook
 * 
 * SETUP (one time):
 * 1. Go to https://emailjs.com → sign up free
 * 2. Add Email Service (Gmail recommended) → copy SERVICE_ID
 * 3. Create Email Template → copy TEMPLATE_ID
 * 4. Get your Public Key from Account → API Keys
 * 5. Run: npm install @emailjs/browser
 * 6. Fill in the three constants below
 */

import { useState } from 'react'

// ── YOUR EMAILJS CREDENTIALS ──────────────────────
const SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'user_xyz789'
// ─────────────────────────────────────────────────

export function useEmailJS(templateId) {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const send = async (formData) => {
    setStatus('sending')
    try {
      // Dynamic import so the app still works without the package installed
      const emailjs = await import('@emailjs/browser').catch(() => null)

      if (!emailjs || SERVICE_ID === 'YOUR_SERVICE_ID') {
        // Fallback: open mailto link
        const subject = encodeURIComponent(`New enquiry from ${formData.name || formData.fullName || 'rufadem.com'}`)
        const body    = encodeURIComponent(JSON.stringify(formData, null, 2))
        window.open(`mailto:hello@rufadem.com?subject=${subject}&body=${body}`)
        setStatus('success')
        return
      }

      await emailjs.default.send(SERVICE_ID, templateId, {
        ...formData,
        to_email: 'hello@rufadem.com',
        reply_to: formData.email,
      }, PUBLIC_KEY)

      setStatus('success')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  const reset = () => setStatus('idle')
  return { send, status, reset }
}
