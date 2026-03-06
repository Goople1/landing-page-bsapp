const stats = [
  { value: '50+',   label: 'Proyectos Entregados' },
  { value: '99.9%', label: 'Uptime Garantizado' },
  { value: '5+',    label: 'Años de Experiencia' },
  { value: '24/7',  label: 'Soporte Técnico' },
]

export default function Stats() {
  return (
    <section id="nosotros" className="py-14 md:py-20 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.04), transparent)' }} />
      <div className="section-container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-extrabold tracking-tighter gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm font-medium" style={{ color: 'rgba(255,255,255,0.42)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
