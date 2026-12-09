import { useState, useEffect } from 'react'
import { Menu, X, Instagram, MessageCircle } from 'lucide-react'
import logo from '../assets/logonav.webp'
import flagEs from '../assets/es.svg'
import flagEn from '../assets/en.svg'
import { useLang } from '../LanguageContext'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggleLang, t } = useLang()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll() // por si la página se abre ya desplazada (recarga a mitad o enlace a #seccion)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => setIsOpen(false)

  const navLinks = [
    { label: t.nav.quienes, href: '#quienes-somos' },
    { label: t.nav.artistas, href: '#artistas' },
    { label: t.nav.trabajos, href: '#trabajos' },
    { label: t.nav.contacto, href: '#contacto' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0d0d0d]/95 backdrop-blur-sm shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <div className={`max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
        {/* Logo: el PNG trae mucho margen vacío arriba y abajo. La caja ocupa solo la franja
            del texto y la imagen se centra en ella sin recortar, para que el brillo no se corte. */}
        <a
          href="#inicio"
          className={`relative block w-36 md:w-48 aspect-[794/300] transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-label="Arpia Tattoo, inicio"
        >
          <img
            src={logo}
            alt="Arpia Tattoo"
            className="absolute left-0 top-1/2 w-full max-w-none -translate-y-[42.7%] pointer-events-none invert drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
          />
        </a>

        {/* Desktop links + language switcher */}
        <div className="hidden xl:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="whitespace-nowrap text-sm font-medium tracking-widest uppercase text-neutral-400 hover:text-[#b91c1c] transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Language toggle */}
          <div className="flex items-center gap-1 bg-[#1a1a1a] border border-neutral-700 rounded-sm p-1">
            <button onClick={() => lang !== 'es' && toggleLang()} aria-label="Español"
              className={`overflow-hidden rounded-sm transition-all duration-200 ${lang === 'es' ? 'opacity-100 ring-1 ring-[#b91c1c]' : 'opacity-30 hover:opacity-60'}`}>
              <img src={flagEs} alt="Español" className="h-4 w-6 object-cover block" />
            </button>
            <button onClick={() => lang !== 'en' && toggleLang()} aria-label="English"
              className={`overflow-hidden rounded-sm transition-all duration-200 ${lang === 'en' ? 'opacity-100 ring-1 ring-[#b91c1c]' : 'opacity-30 hover:opacity-60'}`}>
              <img src={flagEn} alt="English" className="h-4 w-6 object-cover block" />
            </button>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href="https://instagram.com/arpiatattoo" target="_blank" rel="noopener noreferrer"
              className="text-neutral-500 hover:text-[#b91c1c] transition-colors" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://wa.me/34611466867" target="_blank" rel="noopener noreferrer"
              className="text-neutral-500 hover:text-[#25D366] transition-colors" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>

          {/* CTA fijo */}
          <a
            href="#contacto"
            className="whitespace-nowrap px-5 py-2.5 bg-[#b91c1c] text-white text-xs font-semibold tracking-widest uppercase hover:bg-[#991b1b] transition-colors duration-200"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile: language + hamburger */}
        <div className="xl:hidden flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#1a1a1a] border border-neutral-700 rounded-sm p-1">
            <button onClick={() => lang !== 'es' && toggleLang()} aria-label="Español"
              className={`overflow-hidden rounded-sm transition-all duration-200 ${lang === 'es' ? 'opacity-100 ring-1 ring-[#b91c1c]' : 'opacity-30 hover:opacity-60'}`}>
              <img src={flagEs} alt="Español" className="h-4 w-6 object-cover block" />
            </button>
            <button onClick={() => lang !== 'en' && toggleLang()} aria-label="English"
              className={`overflow-hidden rounded-sm transition-all duration-200 ${lang === 'en' ? 'opacity-100 ring-1 ring-[#b91c1c]' : 'opacity-30 hover:opacity-60'}`}>
              <img src={flagEn} alt="English" className="h-4 w-6 object-cover block" />
            </button>
          </div>
          <button
            className="text-neutral-300 hover:text-[#b91c1c] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menú"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        } bg-[#0d0d0d]/98 backdrop-blur-sm`}
      >
        <ul className="flex flex-col px-6 pb-6 gap-5 pt-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="block text-base font-medium tracking-widest uppercase text-neutral-300 hover:text-[#b91c1c] transition-colors duration-200 border-b border-neutral-800 pb-4"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              onClick={handleLinkClick}
              className="block text-center px-6 py-3 bg-[#b91c1c] text-white text-sm font-semibold tracking-widest uppercase"
            >
              {t.nav.cta}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
