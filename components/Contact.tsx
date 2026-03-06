'use client'

import { useState } from 'react'
import { Send, MapPin, Mail, Clock, ArrowRight, MessageSquare } from 'lucide-react'

const WA_NUMBER = '51931362279'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1400)
  }

  return (
    <section id="contacto" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)', transform: 'translate(-35%, 35%)' }} />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

          {/* ── LEFT ── */}
          <div>
            <div className="section-badge">Contacto</div>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-5">
              Hablemos de tu{' '}
              <span className="gradient-text">próximo proyecto</span>
            </h2>
            <p className="text-sm leading-relaxed max-w-md mb-10"
              style={{ color: 'rgba(255,255,255,0.55)' }}>
              Describe tu visión. Nuestro equipo técnico analizará tu caso y te contactará
              en menos de 24 horas con una propuesta concreta.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail,   label: 'Email',     value: 'contacto@bsapp.pe', href: 'mailto:contacto@bsapp.pe' },
                { icon: MapPin, label: 'Ubicación', value: 'Lima, Perú',         href: null },
                { icon: Clock,  label: 'Respuesta', value: '< 24 horas hábiles', href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.10)' }}>
                    <Icon className="w-4 h-4" style={{ color: '#818CF8' }} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest mb-0.5"
                      style={{ color: 'rgba(255,255,255,0.30)' }}>{label}</p>
                    {href ? (
                      <a href={href} className="text-sm" style={{ color: 'rgba(255,255,255,0.70)' }}>{value}</a>
                    ) : (
                      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.70)' }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-9 px-5 py-3 rounded-xl text-sm wa-btn">
              <MessageSquare className="w-4 h-4" style={{ color: '#25D366' }} />
              Escribir por WhatsApp
              <ArrowRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          {/* ── RIGHT: Terminal form ── */}
          <div>
            {status === 'sent' ? (
              <div className="h-full min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(99,102,241,0.12)' }}>
                    <Send className="w-7 h-7" style={{ color: '#818CF8' }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">¡Mensaje recibido!</h3>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.50)' }}>
                    Te contactaremos en menos de 24 horas.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl p-7 md:p-8"
                style={{ background: '#13131A', border: '1px solid rgba(255,255,255,0.07)' }}>
                {/* Terminal chrome */}
                <div className="flex items-center gap-1.5 mb-7 pb-5"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span className="w-3 h-3 rounded-full bg-red-500/50" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <span className="w-3 h-3 rounded-full" style={{ background: 'rgba(99,102,241,0.60)' }} />
                  <span className="text-xs ml-4 font-mono" style={{ color: 'rgba(255,255,255,0.22)' }}>
                    nuevo_proyecto.json
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-7">
                  {[
                    { key: 'name',  label: '> nombre_completo',    type: 'text',  placeholder: 'Tu nombre completo', required: true },
                    { key: 'email', label: '> correo_electronico', type: 'email', placeholder: 'tu@empresa.com',    required: true },
                    { key: 'phone', label: '> telefono',           type: 'tel',   placeholder: '+51 900 000 000',   required: false },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-[10px] uppercase tracking-[0.15em] mb-2 font-mono"
                        style={{ color: 'rgba(255,255,255,0.28)' }}>
                        {field.label}
                      </label>
                      <input type={field.type} name={field.key}
                        value={form[field.key as keyof typeof form]}
                        onChange={handleChange} placeholder={field.placeholder}
                        required={field.required} className="input-terminal" />
                    </div>
                  ))}

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.15em] mb-2 font-mono"
                      style={{ color: 'rgba(255,255,255,0.28)' }}>
                      {'> descripcion_proyecto'}
                    </label>
                    <textarea name="message" value={form.message} onChange={handleChange}
                      placeholder="Describe tu proyecto, desafíos actuales y objetivo..."
                      required rows={4} className="input-terminal resize-none" />
                  </div>

                  <button type="submit" disabled={status === 'sending'}
                    className="btn-primary w-full text-sm py-3.5 gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/25 border-t-white/70 rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" /> Enviar Propuesta</>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
