import { useEffect, useState } from 'react'
import { Instagram, ArrowUpRight, MessageCircle } from 'lucide-react'
import { useLang } from '../LanguageContext'
import SectionHeader from './SectionHeader'
import { artistas, EVENTO_ARTISTA, whatsappCon } from '../data/artistas'

export default function Artistas() {
  const { t, lang } = useLang()
  const [activo, setActivo] = useState(artistas[0].slug)
  // Móvil: el degradado del borde derecho avisa de que hay más nombres; se quita al llegar al final
  const [alFinal, setAlFinal] = useState(false)
  const alDeslizar = (e) => {
    const el = e.currentTarget
    setAlFinal(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  // Al pulsar una franja de la portada se abre directamente la ficha de esa persona
  useEffect(() => {
    const handler = (e) => setActivo(e.detail)
    window.addEventListener(EVENTO_ARTISTA, handler)
    return () => window.removeEventListener(EVENTO_ARTISTA, handler)
  }, [])

  const a = artistas.find((x) => x.slug === activo) ?? artistas[0]
  const etiquetaEstilos = a.estilosLabel ? a.estilosLabel[lang] : lang === 'es' ? 'Estilos' : 'Styles'

  return (
    <section id="artistas" className="py-24 md:py-32 bg-[#111111] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader tag={t.artistas.tag} titulo={t.artistas.titulo}>
          {t.artistas.subtitulo}
        </SectionHeader>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:border-t lg:border-white/10">
          {/* Selector: lista en escritorio, fila deslizable en móvil */}
          <div className="relative lg:col-span-4">
          <ul
            role="tablist"
            aria-label={t.artistas.titulo}
            onScroll={alDeslizar}
            className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0 pb-6 lg:pb-0 lg:h-full lg:border-r lg:border-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {artistas.map((p) => {
              const sel = p.slug === a.slug
              return (
                <li key={p.slug} className="shrink-0">
                  <button
                    role="tab"
                    aria-selected={sel}
                    onClick={() => setActivo(p.slug)}
                    className={`group relative w-full text-left flex items-baseline gap-4 px-4 py-3 lg:px-0 lg:py-6 lg:pr-6 border lg:border-0 lg:border-b border-white/10 transition-colors ${
                      sel ? 'border-[#b91c1c] lg:border-white/10' : ''
                    }`}
                  >
                    {/* Barra roja del seleccionado (escritorio) */}
                    <span
                      className={`hidden lg:block absolute right-[-1px] top-0 bottom-0 w-[2px] bg-[#b91c1c] transition-opacity ${
                        sel ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span className="flex flex-col">
                      <span
                        className={`font-gothic text-2xl lg:text-4xl leading-none whitespace-nowrap transition-colors ${
                          sel ? 'text-white' : 'text-neutral-600 group-hover:text-neutral-300'
                        }`}
                      >
                        {p.nombre}
                      </span>
                      <span className="hidden lg:block mt-2 text-[11px] tracking-[0.3em] uppercase text-neutral-500">
                        {p.especialidad[lang]}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div
            aria-hidden="true"
            className={`lg:hidden pointer-events-none absolute top-0 bottom-6 -right-6 w-20 bg-gradient-to-l from-[#111111] to-transparent transition-opacity duration-300 ${
              alFinal ? 'opacity-0' : 'opacity-100'
            }`}
          />
          </div>

          {/* Ficha del seleccionado */}
          <div key={a.slug} role="tabpanel" className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 animate-aparecer">
            <div className="relative md:border-r border-white/10 lg:p-8 lg:pr-8">
              <img
                src={a.img}
                alt={`${a.nombre}, ${a.especialidad[lang]} en Arpia Tattoo`}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>

            <div className="flex flex-col pt-8 md:pt-0 md:pl-8 lg:p-8">
              <span className="text-[#ef4444] text-xs font-semibold tracking-[0.35em] uppercase mb-3">
                {a.especialidad[lang]}
              </span>
              <h3 className="font-gothic text-4xl lg:text-5xl text-white leading-none mb-6">{a.nombre}</h3>
              <p className="text-neutral-300 text-sm md:text-[15px] leading-relaxed mb-8">{a.descripcion[lang]}</p>

              <div className="border-t border-white/10 pt-5 mb-8">
                <p className="text-neutral-500 text-[11px] tracking-[0.3em] uppercase mb-2">{etiquetaEstilos}</p>
                <p className="text-neutral-200 text-sm leading-relaxed">{a.estilos[lang]}</p>
              </div>

              {/* Cita directa con esta persona: abre WhatsApp con el mensaje ya escrito */}
              <a
                href={whatsappCon(a.cita.mensaje[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto mb-3 inline-flex items-center justify-center gap-3 px-5 py-4 bg-[#b91c1c] text-white text-sm font-semibold tracking-widest uppercase hover:bg-[#991b1b] hover:shadow-lg hover:shadow-[#b91c1c]/30 transition-all"
              >
                <MessageCircle size={16} />
                {t.artistas.pedirCita}
              </a>

              <a
                href={`https://instagram.com/${a.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 px-5 py-4 border border-white/15 text-white text-sm tracking-wide hover:border-[#b91c1c] hover:text-[#ef4444] transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <Instagram size={16} />@{a.instagram}
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
