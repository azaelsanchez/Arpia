import { Instagram, MessageCircle, MapPin } from 'lucide-react'
import { useLang } from '../LanguageContext'
import logo from '../assets/logonav.webp'

function Titulo({ children }) {
  return <p className="text-neutral-500 text-[11px] tracking-[0.3em] uppercase mb-5">{children}</p>
}

export default function Footer() {
  const { t } = useLang()

  const enlaces = [
    { label: t.nav.quienes, href: '#quienes-somos' },
    { label: t.nav.artistas, href: '#artistas' },
    { label: t.nav.trabajos, href: '#trabajos' },
    { label: t.nav.contacto, href: '#contacto' },
  ]

  return (
    <footer className="bg-[#0d0d0d] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 py-14 md:py-16">
          {/* Marca */}
          <div className="md:col-span-5">
            {/* Logo recortado a la franja del texto (el PNG trae mucho margen) */}
            <a href="#inicio" className="relative block w-52 aspect-[794/300] mb-5" aria-label="Arpia Tattoo, inicio">
              <img
                src={logo}
                alt="Arpia Tattoo"
                className="absolute left-0 top-1/2 w-full max-w-none -translate-y-[42.7%] pointer-events-none invert drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              />
            </a>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">{t.footer.lema}</p>
          </div>

          {/* Navegación */}
          <nav className="md:col-span-3" aria-label={t.footer.navegacion}>
            <Titulo>{t.footer.navegacion}</Titulo>
            <ul className="flex flex-col gap-3">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="text-neutral-300 hover:text-white text-sm transition-colors">
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="md:col-span-4">
            <Titulo>{t.footer.estudio}</Titulo>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex gap-3 text-neutral-300">
                <MapPin size={16} className="text-[#ef4444] shrink-0 mt-0.5" />
                <span>
                  C/ del Poeta Ricard Sanmartí,&nbsp;4
                  <br />
                  Benimaclet, 46020 València
                </span>
              </li>
              <li>
                <a href="https://wa.me/34611466867" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-neutral-300 hover:text-white transition-colors">
                  <MessageCircle size={16} className="text-[#ef4444]" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="https://instagram.com/arpiatattoo" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-neutral-300 hover:text-white transition-colors">
                  <Instagram size={16} className="text-[#ef4444]" /> @arpiatattoo
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright y autoría juntos, centrados en una sola línea (se parte en dos en móvil) */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-600 text-center">
          <p>© {new Date().getFullYear()} Arpia Tattoo. {t.footer.derechos}</p>
          <span className="hidden sm:inline text-[#b91c1c]" aria-hidden="true">·</span>
          <p>
            Desarrollado por{' '}
            <a
              href="https://github.com/azaelsanchez"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              Azael Sánchez
            </a>
          </p>
        </div>

        {/* Textos legales (se abren en una ventana, ver Legal.jsx) */}
        <nav aria-label={t.footer.legal.titulo} className="pb-6 -mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-neutral-600">
          <a href="#aviso-legal" className="hover:text-neutral-400 transition-colors">{t.footer.legal.aviso}</a>
          <a href="#privacidad" className="hover:text-neutral-400 transition-colors">{t.footer.legal.privacidad}</a>
          <a href="#cookies" className="hover:text-neutral-400 transition-colors">{t.footer.legal.cookies}</a>
        </nav>
      </div>
    </footer>
  )
}
