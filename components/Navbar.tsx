'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros',  href: '#nosotros' },
  { label: 'Contacto',  href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={scrolled ? {
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        background: 'rgba(13,13,18,0.90)',
        borderBottom: '1px solid rgba(99,102,241,0.12)',
      } : { background: 'transparent' }}>
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium nav-link">
                {link.label}
              </a>
            ))}
            <a href="#contacto" className="btn-primary text-sm gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Iniciar Proyecto
            </a>
          </div>

          {/* Mobile */}
          <button className="md:hidden p-2 rounded-xl transition-all"
            style={{ border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.55)' }}
            onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-5 pt-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="block py-3 text-sm font-medium"
                style={{ color: 'rgba(255,255,255,0.60)' }}
                onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contacto" className="btn-primary text-sm gap-2 mt-3 w-full"
              onClick={() => setMenuOpen(false)}>
              <Sparkles className="w-3.5 h-3.5" /> Iniciar Proyecto
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
