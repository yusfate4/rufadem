import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'

import Layout from './components/layout/Layout'
import Cursor from './components/ui/Cursor'
import Preloader from './components/ui/Preloader'
import FloatingActions from './components/ui/FloatingActions'
import AIChat from './components/ui/AIChat'
import CookieConsent from './components/ui/CookieConsent'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Work from './pages/Work'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Book from './pages/Book'
import Privacy from './pages/Privacy'

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration:1.2, easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)), smoothWheel:true })
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])
  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0,0) }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"        element={<Layout><Home/></Layout>}/>
        <Route path="/about"   element={<Layout><About/></Layout>}/>
        <Route path="/services" element={<Layout><Services/></Layout>}/>
        <Route path="/work"    element={<Layout><Work/></Layout>}/>
        <Route path="/careers" element={<Layout><Careers/></Layout>}/>
        <Route path="/contact" element={<Layout><Contact/></Layout>}/>
        <Route path="/book"    element={<Layout><Book/></Layout>}/>
        <Route path="/privacy" element={<Layout><Privacy/></Layout>}/>
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll/>
      <Preloader/>
      <Cursor/>
      <ScrollToTop/>
      <AnimatedRoutes/>
      <FloatingActions/>   {/* WhatsApp + scroll-to-top (desktop) / Call+WA+Book+REMI (mobile) */}
      <AIChat/>            {/* REMI chat — bottom left on desktop, triggered via mobile bar */}
      <CookieConsent/>     {/* Cookie banner — above mobile bar */}
    </BrowserRouter>
  )
}
