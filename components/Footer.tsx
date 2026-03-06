import { Github, Linkedin, Twitter } from 'lucide-react'
import Logo from './Logo'

const WA_NUMBER = '51931362279'

export default function Footer() {
  return (
    <footer className="pt-14 pb-8" style={{ borderTop: '1px solid rgba(99,102,241,0.10)' }}>
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <Logo />
            <p className="text-sm mt-5 max-w-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.38)' }}>
              Ingeniería de software premium para empresas que no aceptan mediocridades.
              Construimos el futuro digital con precisión milimétrica.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: Github,   href: '#', label: 'GitHub' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Twitter,  href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center icon-btn"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(129,140,248,0.50)' }}>
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {['Desarrollo a Medida', 'Mantenimiento', 'Ethical Hacking', 'Integración con IA'].map((item) => (
                <li key={item}>
                  <a href="#servicios" className="text-sm footer-link">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(129,140,248,0.50)' }}>
              Contacto
            </h4>
            <ul className="space-y-2.5">
              <li className="text-sm footer-link">Lima, Perú 🇵🇪</li>
              <li>
                <a href={`tel:+${WA_NUMBER}`} className="text-sm footer-link">+51 931 362 279</a>
              </li>
              <li>
                <a href="mailto:contacto@bsapp.pe" className="text-sm footer-link">contacto@bsapp.pe</a>
              </li>
              <li>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"
                  className="text-sm footer-link-wa">
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.22)' }}>
            © {new Date().getFullYear()} BSAPP Company. Todos los derechos reservados.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
            Construido con precisión · Lima, Perú
          </p>
        </div>
      </div>
    </footer>
  )
}
