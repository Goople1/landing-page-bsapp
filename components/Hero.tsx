import { ArrowRight, Shield, Zap, Server, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-[900px] h-[900px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 65%)', transform: 'translate(-45%,-40%)' }} />
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.09) 0%, transparent 65%)', transform: 'translate(40%,45%)' }} />

      <div className="section-container relative z-10 py-24 md:py-32">
        <div className="max-w-3xl">

          {/* BSAPP — brand protagonist */}
          <div className="mb-10">
            <div className="text-7xl md:text-8xl lg:text-[108px] font-black tracking-tighter leading-none select-none gradient-text">
              BSAPP
            </div>
            <div className="flex items-center gap-3 mt-3">
              <div className="h-px flex-1 max-w-[160px]"
                style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.55), transparent)' }} />
              <span className="text-[11px] tracking-[0.35em] uppercase font-semibold"
                style={{ color: 'rgba(129,140,248,0.65)' }}>
                Company
              </span>
            </div>
          </div>

          {/* Tagline headline */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.08] mb-7 text-white">
            Ingeniería que{' '}
            <span className="gradient-text">no duerme.</span>
            <br />
            Sistemas que{' '}
            <span className="gradient-text">no fallan.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-[17px] leading-relaxed max-w-xl mb-10"
            style={{ color: 'rgba(255,255,255,0.58)' }}>
            Construimos plataformas digitales para alta concurrencia.
            Software crítico con arquitectura de nivel enterprise, entregado con precisión milimétrica.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="btn-primary text-sm font-bold gap-2">
              Cotizar Proyecto <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#servicios" className="btn-outline text-sm gap-2">
              Ver Servicios
            </a>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center gap-6 mt-10 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            {[
              { icon: Shield, label: 'Seguridad Enterprise' },
              { icon: Zap,    label: 'Alta Disponibilidad' },
              { icon: Server, label: 'Infraestructura Escalable' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs"
                style={{ color: 'rgba(255,255,255,0.40)' }}>
                <Icon className="w-3.5 h-3.5" style={{ color: 'rgba(99,102,241,0.75)' }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
        style={{ color: 'rgba(255,255,255,0.20)' }}>
        <span className="text-[9px] tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  )
}
