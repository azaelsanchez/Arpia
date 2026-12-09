import { ArrowRight } from 'lucide-react'
import { useLang } from '../LanguageContext'
import logo from '../assets/logonav.webp'
import { artistas, elegirArtista } from '../data/artistas'

export default function Hero() {
  const { t, lang } = useLang()

  return (
    <section id="inicio" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#0d0d0d]">
      {/* Franjas: en blanco y negro; al pasar el ratón la franja se ensancha y recupera el color */}
      <div className="absolute inset-0 flex">
        {artistas.map((p) => (
          <a
            key={p.slug}
            href="#artistas"
            onClick={() => elegirArtista(p.slug)}
            aria-label={`${p.nombre} · ${p.corto[lang]}`}
            className="group relative flex-1 hover:flex-[1.7] transition-[flex-grow] duration-700 ease-out overflow-hidden border-r border-black/60 last:border-r-0"
          >
            <img
              src={p.img}
              alt=""
              style={{ objectPosition: p.pos }}
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.45] group-hover:grayscale-0 group-hover:brightness-90 transition duration-700"
            />
            {/* Nombre de cada franja (solo escritorio: en móvil las franjas son muy estrechas) */}
            <div className="hidden md:block absolute inset-x-0 bottom-0 p-5 lg:p-6 bg-gradient-to-t from-black/90 to-transparent">
              <span className="block text-[#ef4444] text-[10px] font-semibold tracking-[0.35em] uppercase mb-1">
                {p.corto[lang]}
              </span>
              <span className="block text-white text-sm lg:text-base font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                {p.nombre}
              </span>
              {/* Pista de que la franja se puede pulsar: aparece al pasar el ratón */}
              <span className="flex items-center gap-2 h-0 opacity-0 group-hover:h-5 group-hover:mt-2 group-hover:opacity-100 group-focus-visible:h-5 group-focus-visible:mt-2 group-focus-visible:opacity-100 overflow-hidden text-neutral-300 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap transition-all duration-500">
                {t.hero.verFicha}
                <ArrowRight size={12} className="text-[#ef4444]" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Velo central para que se lea el texto sin apagar las franjas de los lados */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.85)_0%,rgba(13,13,13,0.55)_45%,transparent_75%)]" />
      <div className="absolute inset-x-0 top-0 h-32 pointer-events-none bg-gradient-to-b from-[#0d0d0d] to-transparent" />

      {/* Marca + titular + botones (no bloquea el hover de las franjas salvo en los botones) */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        {/* Logo: el PNG tiene mucho margen; la caja ocupa solo la franja del texto */}
        <div className="relative w-[85vw] max-w-[620px] aspect-[794/300] mb-4">
          <img
            src={logo}
            alt="Arpia Tattoo"
            className="absolute left-0 top-1/2 w-full max-w-none -translate-y-[42.7%] invert drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]"
          />
        </div>

        <h1 className="text-neutral-200 text-xs sm:text-sm md:text-base tracking-[0.3em] md:tracking-[0.4em] uppercase leading-relaxed mb-2">
          {t.hero.titulo}
        </h1>
        <p className="text-neutral-400 text-xs md:text-sm tracking-[0.25em] uppercase mb-10">
          <span className="text-[#b91c1c]">—</span> {t.hero.lugar} <span className="text-[#b91c1c]">—</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <a
            href="#contacto"
            className="px-8 py-3.5 bg-[#b91c1c] text-white font-semibold tracking-widest uppercase text-sm hover:bg-[#991b1b] hover:shadow-lg hover:shadow-[#b91c1c]/40 transition-all duration-200"
          >
            {t.hero.btnCita}
          </a>
          <a
            href="#artistas"
            className="px-8 py-3.5 border border-white/40 bg-black/30 backdrop-blur-sm text-white font-semibold tracking-widest uppercase text-sm hover:border-[#b91c1c] hover:text-[#b91c1c] transition-all duration-200"
          >
            {t.hero.btnEquipo}
          </a>
        </div>
      </div>
    </section>
  )
}
