import { useState } from 'react'
import { MessageCircle, MapPin, Instagram, ArrowUpRight } from 'lucide-react'
import { useLang } from '../LanguageContext'
import SectionHeader from './SectionHeader'
import { whatsappCon } from '../data/artistas'

// ─── CONFIGURACIÓN ───────────────────────────────────────────────────────────
const WHATSAPP_MESSAGE = 'Hola! Me gustaría pedir información sobre un tatuaje 🖤'
const INSTAGRAM_USERNAME = 'arpiatattoo'
const COMO_LLEGAR = 'https://www.google.com/maps/search/?api=1&query=Arpia+Tattoo+Valencia'
// ─────────────────────────────────────────────────────────────────────────────
// El horario está quitado a propósito: el estudio trabaja solo con cita previa.
// Los textos siguen en i18n (contacto.horarios) por si se quiere recuperar.

const whatsappUrl = whatsappCon(WHATSAPP_MESSAGE)

export default function Contacto() {
  const { t, lang } = useLang()
  // El mapa de Google pone cookies: solo se carga cuando la persona lo pide (así no hace falta banner)
  const [verMapa, setVerMapa] = useState(false)

  return (
    <section id="contacto" className="py-24 md:py-32 bg-[#111111] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader tag={t.contacto.tag} titulo={t.contacto.titulo}>
          {t.contacto.subtitulo}
        </SectionHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/10">
          {/* Columna de contacto */}
          <div className="flex flex-col lg:border-r border-white/10">
            {/* WhatsApp: la vía principal */}
            <div className="p-8 md:p-10 border-b border-white/10">
              <p className="text-neutral-500 text-[11px] tracking-[0.3em] uppercase mb-3">WhatsApp</p>
              <h3 className="font-gothic text-3xl md:text-4xl text-white leading-none mb-4">
                {t.contacto.whatsappTitle}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-8">{t.contacto.whatsappDesc}</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-4 bg-[#b91c1c] text-white font-semibold tracking-widest uppercase text-sm hover:bg-[#991b1b] hover:shadow-lg hover:shadow-[#b91c1c]/40 transition-all duration-200"
              >
                <MessageCircle size={18} />
                {t.contacto.whatsappBtn}
              </a>
            </div>

            {/* Dirección e Instagram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
              <a
                href={COMO_LLEGAR}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 md:p-10 border-b sm:border-b-0 sm:border-r border-white/10 hover:bg-white/[0.02] transition-colors"
              >
                <p className="flex items-center justify-between text-neutral-500 text-[11px] tracking-[0.3em] uppercase mb-3">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={14} className="text-[#ef4444]" />
                    {t.contacto.ubicacion}
                  </span>
                  <ArrowUpRight size={14} className="group-hover:text-[#ef4444] transition-colors" />
                </p>
                <p className="text-neutral-200 text-sm leading-relaxed">
                  C/ del Poeta Ricard Sanmartí,&nbsp;4<br />
                  Benimaclet, 46020 València
                </p>
              </a>
              <a
                href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 md:p-10 hover:bg-white/[0.02] transition-colors"
              >
                <p className="flex items-center justify-between text-neutral-500 text-[11px] tracking-[0.3em] uppercase mb-3">
                  <span className="inline-flex items-center gap-2">
                    <Instagram size={14} className="text-[#ef4444]" />
                    Instagram
                  </span>
                  <ArrowUpRight size={14} className="group-hover:text-[#ef4444] transition-colors" />
                </p>
                <p className="text-neutral-200 text-sm">@{INSTAGRAM_USERNAME}</p>
                <p className="text-neutral-500 text-xs mt-1">
                  {lang === 'es' ? 'Últimos trabajos y huecos libres' : 'Latest work and open slots'}
                </p>
              </a>
            </div>
          </div>

          {/* Mapa en tonos oscuros para que case con la web */}
          <div className="relative min-h-[320px] border-t lg:border-t-0 border-white/10">
            {verMapa ? (
              <iframe
                title="Arpia Tattoo · Mapa"
                src="https://maps.google.com/maps?q=Arpia+Tattoo+Valencia&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.9)' }}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <button
                type="button"
                onClick={() => setVerMapa(true)}
                className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center bg-[#0d0d0d] bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.12),transparent_65%)] hover:bg-[#141414] transition-colors"
              >
                <MapPin size={34} className="text-[#ef4444] group-hover:scale-110 transition-transform" />
                <span className="font-gothic text-3xl text-white">{t.contacto.mapaVer}</span>
                <span className="text-neutral-500 text-xs max-w-xs leading-relaxed">{t.contacto.mapaAviso}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
