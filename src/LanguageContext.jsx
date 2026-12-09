import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './i18n'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('es')
  const t = translations[lang]
  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))

  // Mantiene <html lang> en sintonía con el idioma elegido (lectores de pantalla, traductores)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
