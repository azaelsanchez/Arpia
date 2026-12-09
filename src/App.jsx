import { LanguageProvider } from './LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuienesSomos from './components/QuienesSomos'
import Artistas from './components/Artistas'
import InstagramFeed from './components/InstagramFeed'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import Legal from './components/Legal'
import './index.css'

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <QuienesSomos />
        <Artistas />
        <InstagramFeed />
        <Contacto />
      </main>
      <Footer />
      <Legal />
    </LanguageProvider>
  )
}

export default App
