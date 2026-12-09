import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLang } from '../LanguageContext'
import { legal, ACTUALIZADO } from '../data/legal'

// Ventana con los textos legales. Se abre con el hash (#aviso-legal, #privacidad, #cookies),
// así los enlaces del pie se pueden compartir y el botón "atrás" del navegador la cierra.
const leerHash = () => {
  const h = window.location.hash.slice(1)
  return legal[h] ? h : null
}

export default function Legal() {
  const { t, lang } = useLang()
  const [doc, setDoc] = useState(leerHash)
  const cerrarRef = useRef(null)

  useEffect(() => {
    const alCambiar = () => setDoc(leerHash())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const cerrar = () => {
    // Quita el hash sin mover la página
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setDoc(null)
  }

  useEffect(() => {
    if (!doc) return
    const tecla = (e) => e.key === 'Escape' && cerrar()
    document.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    cerrarRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
    }
  }, [doc])

  if (!doc) return null
  const d = legal[doc]

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm animate-aparecer"
      onClick={cerrar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-titulo"
        lang="es"
        className="relative w-full max-w-3xl max-h-full overflow-y-auto bg-[#111111] border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 px-6 md:px-10 py-5 bg-[#111111] border-b border-white/10">
          <h2 id="legal-titulo" className="font-gothic text-3xl md:text-4xl text-white">{d.titulo}</h2>
          <button
            ref={cerrarRef}
            onClick={cerrar}
            aria-label={t.footer.legal.cerrar}
            className="p-2 text-neutral-400 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6 md:px-10 py-8 text-neutral-300 text-sm leading-relaxed">
          {lang === 'en' && (
            <p className="mb-6 text-neutral-500 italic" lang="en">{t.footer.legal.soloEs}</p>
          )}
          {d.secciones.map((s) => (
            <section key={s.h} className="mb-8">
              <h3 className="text-white font-semibold mb-3">{s.h}</h3>
              {s.p.map((p) => <p key={p} className="mb-3">{p}</p>)}
              {s.lista && (
                <ul className="mb-3 pl-4 border-l-2 border-[#b91c1c] flex flex-col gap-1">
                  {s.lista.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
              {s.pie?.map((p) => <p key={p} className="mb-3">{p}</p>)}
            </section>
          ))}
          <p className="text-neutral-500 text-xs">Última actualización: {ACTUALIZADO}.</p>
        </div>
      </div>
    </div>
  )
}
