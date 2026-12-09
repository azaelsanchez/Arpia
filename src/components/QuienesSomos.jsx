import { ArrowRight } from 'lucide-react'
import { useLang } from '../LanguageContext'
import SectionHeader from './SectionHeader'
import nosotros from '../assets/nosotros.webp'

export default function QuienesSomos() {
  const { t } = useLang()

  return (
    <section id="quienes-somos" className="relative py-24 md:py-32 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader tag={t.quienes.tag} titulo={t.quienes.titulo} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Foto del equipo: en blanco y negro, recupera el color al pasar el ratón */}
          <div className="lg:col-span-5 relative group">
            <img
              src={nosotros}
              alt="El equipo de Arpia Tattoo en el estudio de Benimaclet"
              loading="lazy"
              className="relative w-full aspect-[4/3] lg:aspect-[6/7] object-cover object-[50%_30%] lg:object-top grayscale group-hover:grayscale-0 transition duration-700"
            />
          </div>

          {/* Texto */}
          <div className="lg:col-span-7">
            <p className="font-gothic text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8">
              <span className="text-[#b91c1c]">“</span>
              {t.quienes.cita}
              <span className="text-[#b91c1c]">”</span>
            </p>

            <div className="border-l border-[#b91c1c]/60 pl-6 space-y-5 mb-10">
              <p
                className="text-neutral-300 text-base md:text-lg leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: t.quienes.p1
                    .replace('<b>', '<span class="text-white font-semibold">')
                    .replace('</b>', '</span>'),
                }}
              />
              <p className="text-neutral-500 text-base leading-relaxed">{t.quienes.p2}</p>
            </div>

            <a
              href="#artistas"
              className="group/link inline-flex items-center gap-3 text-white text-sm font-semibold tracking-[0.25em] uppercase"
            >
              <span className="border-b border-[#b91c1c] pb-1 group-hover/link:text-[#ef4444] transition-colors">
                {t.quienes.btnArtistas}
              </span>
              <ArrowRight size={16} className="text-[#ef4444] group-hover/link:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
