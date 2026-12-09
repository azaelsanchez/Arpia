// Cabecera común de sección: rombo rojo (el mismo que separa "Arpia·Tattoo" en el logo)
// + etiqueta en versalitas y título en gótica, con una línea fina que cruza hasta el borde.
export default function SectionHeader({ tag, titulo, children, align = 'left' }) {
  const centrado = align === 'center'
  return (
    <header className={`mb-14 md:mb-20 ${centrado ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-4 mb-5 ${centrado ? 'justify-center' : ''}`}>
        <span aria-hidden="true" className="block w-1.5 h-1.5 rotate-45 bg-[#ef4444] shrink-0" />
        <span className="block h-px w-8 bg-[#b91c1c]" />
        <span className="text-neutral-400 text-xs tracking-[0.4em] uppercase">{tag}</span>
        {!centrado && <span className="hidden md:block flex-1 h-px bg-white/10" />}
      </div>
      <h2 className="font-gothic text-5xl md:text-6xl lg:text-7xl text-white leading-none">
        {titulo}
      </h2>
      {children && (
        <div className={`mt-6 text-neutral-400 text-base leading-relaxed max-w-xl ${centrado ? 'mx-auto' : ''}`}>
          {children}
        </div>
      )}
    </header>
  )
}
