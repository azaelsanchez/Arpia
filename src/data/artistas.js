// Datos del equipo, compartidos por la portada (Hero) y la sección Artistas.
// slug: identificador para enlazar desde la portada · corto: rol en una palabra
// pos: encuadre de la foto en las franjas de la portada
// cita: mensaje de WhatsApp ya escrito para pedir cita con esa persona (ES/EN)
import imgSofia from '../assets/sofia.webp'
import imgCristina from '../assets/cristina.webp'
import imgKrea from '../assets/mark.webp'
import imgControlZeta from '../assets/cristian.webp'
import imgHari from '../assets/logohari.webp'

export const artistas = [
  {
    slug: 'sofia',
    nombre: 'Sofía Spiral',
    corto: { es: 'Tatuaje', en: 'Tattoo' },
    pos: '50% 30%',
    cita: {
      mensaje: { es: '¡Hola! Me gustaría pedir cita con Sofía Spiral para un tatuaje 🖤', en: 'Hi! I would like to book a tattoo with Sofía Spiral 🖤' },
    },
    especialidad: { es: 'Tatuadora', en: 'Tattoo Artist' },
    instagram: 'sofiaspiral',
    img: imgSofia,
    descripcion: {
      es: 'Nuestra artista especializada en tattoos a color con referencias de anime y disney. Aunque se le da bien todo: línea fina, detalles en acuarela y mucho más. Aparte de tatuar genial y ser una gran profesional del sector, te hace pasar un rato muy ameno con su carácter arrollador. Es una tía muy chula, con estilazo y no sabemos por qué... pero tiene algo con Nicolás Cage 💘',
      en: 'Our artist specialised in colour tattoos with anime and disney references. Though she excels at everything: fine line, watercolour details and much more. On top of being an amazing tattoo artist and a true professional, she makes every session a great time with her infectious personality. She\'s super cool, has amazing style and we don\'t know why... but she has a thing for Nicolas Cage 💘',
    },
    estilos: { es: 'Color · Anime · Disney · Línea fina · Acuarela', en: 'Colour · Anime · Disney · Fine line · Watercolour' },
  },
  {
    slug: 'cristina',
    nombre: 'Cristina Castillo',
    corto: { es: 'Tatuaje', en: 'Tattoo' },
    pos: '50% 30%',
    cita: {
      mensaje: { es: '¡Hola! Me gustaría pedir cita con Cristina Castillo para un tatuaje 🖤', en: 'Hi! I would like to book a tattoo with Cristina Castillo 🖤' },
    },
    especialidad: { es: 'Tatuadora', en: 'Tattoo Artist' },
    instagram: 'crisstinacastillo_',
    img: imgCristina,
    descripcion: {
      es: 'Nuestra reina del realismo. A color, en blanco y negro, microrealismo... da igual, sus trabajos dejan a todo el mundo con la boca abierta. La encontrarás tatuando al atardecer con una cerveza en la mano, Britney Spears sonando en bucle de fondo y un poquito de salseo de por medio. Porque cicatrizar traumas es mucho mejor en buena compañía. ☕️♥️💋',
      en: 'Our realism queen. Colour, black & grey, micro-realism... it doesn\'t matter, her work leaves everyone speechless. You\'ll find her tattooing at sunset with a beer in hand, Britney Spears blasting on repeat and a little drama on the side. Because healing traumas is always better in good company. ☕️♥️💋',
    },
    estilos: { es: 'Realismo a color · Realismo B&N · Microrealismo', en: 'Colour realism · B&W realism · Micro-realism' },
  },
  {
    slug: 'krea',
    nombre: 'Krea',
    corto: { es: 'Tatuaje', en: 'Tattoo' },
    pos: '50% 30%',
    cita: {
      mensaje: { es: '¡Hola! Me gustaría pedir cita con Krea para un tatuaje 🖤', en: 'Hi! I would like to book a tattoo with Krea 🖤' },
    },
    especialidad: { es: 'Tatuador', en: 'Tattoo Artist' },
    instagram: 'krea.lmk',
    img: imgKrea,
    descripcion: {
      es: 'Posiblemente el tío más chulitillo que te encuentres por la calle. Se caracteriza por su estilo New School, freehand, black work, B&N.. La verdad que consideramos que es un artista muy polifacético porque se le da muy bien todo. Si quieres llevar un buen tatuaje y ser la envidia de tu barrio.. ¡él es tu tatuador! ✌🏻',
      en: 'Possibly the coolest guy you\'ll ever run into on the street. He\'s known for his New School, freehand, black work and B&W styles. We truly believe he\'s an incredibly versatile artist because he\'s great at everything. If you want a killer tattoo and be the envy of your neighbourhood.. he\'s your guy! ✌🏻',
    },
    estilos: { es: 'New School · Freehand · Black Work · B&N', en: 'New School · Freehand · Black Work · B&W' },
  },
  {
    slug: 'controlzeta',
    nombre: 'Control Zeta',
    corto: { es: 'Láser', en: 'Laser' },
    pos: '35% 30%',
    cita: {
      mensaje: { es: '¡Hola! Me gustaría información sobre la eliminación de tatuajes con láser (Control Zeta) 🖤', en: 'Hi! I would like information about laser tattoo removal with Control Zeta 🖤' },
    },
    especialidad: { es: 'Eliminación de tatuajes', en: 'Tattoo Removal' },
    instagram: 'controlzeta_laser',
    img: imgControlZeta,
    descripcion: {
      es: 'Técnico especialista en eliminación de tatuajes con 6 años de experiencia. Te asesorará en cada sesión: evolución, curación y tiempos de espera.',
      en: 'Tattoo removal specialist with 6 years of experience. He will guide you through every session: progress, aftercare and waiting times.',
    },
    estilosLabel: { es: 'Tecnología con Láser Médico', en: 'Medical Laser Technology' },
    estilos: {
      es: 'Láser Q-Switched ND:YAG con certificación médica europea. Potente, eficiente y seguro. Sin marcas ni daños en la piel.',
      en: 'Q-Switched ND:YAG laser with European medical certification. Powerful, efficient and safe. No marks or skin damage.',
    },
  },
  {
    slug: 'hari',
    nombre: 'Hari Piercing',
    corto: { es: 'Piercing', en: 'Piercing' },
    pos: '50% 45%',
    cita: {
      mensaje: { es: '¡Hola! Me gustaría pedir cita para un piercing con Hari Piercing 🖤', en: 'Hi! I would like to book a piercing with Hari Piercing 🖤' },
    },
    especialidad: { es: 'Piercing', en: 'Piercing Artist' },
    instagram: 'haripiercing',
    img: imgHari,
    descripcion: {
      es: 'Sofía, con más de 10 años de experiencia en el sector del piercing, y Cristian con su meticulosidad y perfeccionismo harán que tus perforaciones siempre estén en el sitio perfecto, de la forma perfecta y con la joya perfecta.',
      en: 'Sofía, with over 10 years of experience in piercing, and Cristian with his precision and perfectionism, will ensure your piercings are always placed in exactly the right spot, in the perfect way, with the perfect jewel.',
    },
    estilosLabel: { es: 'Técnica y joyería', en: 'Technique & jewellery' },
    estilos: {
      es: 'Aguja americana · Joyería de titanio grado implante · Gran variedad de formas, brillos, piedras naturales y colores.',
      en: 'American needle · Implant-grade titanium jewellery · Wide variety of shapes, finishes, natural stones and colours.',
    },
  },
]

export const WHATSAPP_NUMBER = '34611466867'
// Se usa api.whatsapp.com y no wa.me: la redirección de wa.me rompe los emojis (🖤 llega como "�")
export const whatsappCon = (mensaje) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(mensaje)}`

// La portada avisa a la sección Artistas de a quién se ha pulsado.
export const EVENTO_ARTISTA = 'arpia:artista'
export function elegirArtista(slug) {
  window.dispatchEvent(new CustomEvent(EVENTO_ARTISTA, { detail: slug }))
}

