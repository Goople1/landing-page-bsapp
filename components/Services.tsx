import { Code2, Wrench, ShieldCheck, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react'

const services = [
  {
    icon: Code2,
    tag: 'SaaS · Plataformas · APIs',
    title: 'Desarrollo a Medida',
    description: 'Arquitecturas desde cero. SaaS y plataformas robustas de latencia cero, construidas para escalar sin límites desde el primer sprint.',
    features: ['Arquitecturas microservicios', 'APIs RESTful y GraphQL', 'SaaS multi-tenant', 'Integraciones enterprise'],
    accent: 'rgba(99,102,241,0.12)',
    iconColor: '#818CF8',
  },
  {
    icon: Wrench,
    tag: 'Legacy → Modern',
    title: 'Mantenimiento & Evolución',
    description: 'Erradicamos la deuda técnica. Refactorizamos y escalamos tu sistema existente sin interrumpir ni un minuto de tu operación.',
    features: ['Refactorización profunda', 'Optimización de rendimiento', 'Migración de infraestructura', 'Monitoreo 24/7'],
    accent: 'rgba(139,92,246,0.12)',
    iconColor: '#A78BFA',
  },
  {
    icon: ShieldCheck,
    tag: 'DAST · SAST · Pentest',
    title: 'Ethical Hacking',
    description: 'Auditorías ofensivas y defensivas integradas en tu pipeline. Protegemos tu activo más crítico antes de que lo haga alguien más.',
    features: ['Pentesting de aplicaciones', 'Análisis estático SAST', 'Hardening de servidores', 'Red Team exercises'],
    accent: 'rgba(34,211,238,0.10)',
    iconColor: '#22D3EE',
  },
  {
    icon: Cpu,
    tag: 'LLMs · Agentes · Automatización',
    title: 'Integración con IA',
    description: 'Incorporamos inteligencia artificial real a tu producto. Agentes autónomos, pipelines LLM y automatización que generan ventaja competitiva.',
    features: ['Agentes con LLMs', 'RAG & bases vectoriales', 'Automatización de procesos', 'APIs de modelos de lenguaje'],
    accent: 'rgba(99,102,241,0.08)',
    iconColor: '#6366F1',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.30), transparent)' }} />

      <div className="section-container">
        {/* Header */}
        <div className="mb-16">
          <div className="section-badge">Servicios</div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-4">
            Ingeniería de <span className="gradient-text">alto impacto</span>
          </h2>
          <p className="text-base max-w-lg" style={{ color: 'rgba(255,255,255,0.50)' }}>
            Cuatro disciplinas dominadas con profundidad. Ningún compromiso con la excelencia técnica.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="card-base group cursor-default">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6"
                  style={{ background: service.accent }}>
                  <Icon className="w-6 h-6" style={{ color: service.iconColor }} strokeWidth={1.5} />
                </div>

                <p className="text-[10px] font-bold tracking-[0.14em] uppercase mb-2"
                  style={{ color: 'rgba(129,140,248,0.60)' }}>
                  {service.tag}
                </p>

                <h3 className="text-xl font-bold tracking-tight mb-3 text-white">{service.title}</h3>

                <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.52)' }}>
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-xs"
                      style={{ color: 'rgba(255,255,255,0.48)' }}>
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: service.iconColor }} strokeWidth={2} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                  style={{ color: '#818CF8' }}>
                  Más información <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
