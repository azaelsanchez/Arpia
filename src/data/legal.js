// Textos legales (LSSI-CE y RGPD). Se publican en castellano, que es lo que exige la normativa.
// Si cambia el titular, el email o algún proveedor (alojamiento, mapa, tipografías), actualizar aquí.

export const TITULAR = {
  nombre: 'Sofía Villalba Buzón',
  nif: '18450514Y',
  domicilio: 'C/ del Poeta Ricard Sanmartí, 4, 46020 València (Benimaclet), España',
  email: 'arpiatattoovlc@gmail.com',
}

export const ACTUALIZADO = 'diciembre de 2026'

const datosTitular = [
  `Titular: ${TITULAR.nombre}`,
  `NIF: ${TITULAR.nif}`,
  `Domicilio: ${TITULAR.domicilio}`,
  `Email: ${TITULAR.email}`,
  'Teléfono / WhatsApp: +34 611 46 68 67',
]

export const legal = {
  'aviso-legal': {
    titulo: 'Aviso legal',
    secciones: [
      {
        h: '1. Datos identificativos',
        p: [
          'En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web (arpiatattoo.com):',
        ],
        lista: datosTitular,
      },
      {
        h: '2. Objeto',
        p: [
          'Este sitio web presenta el estudio Arpia Tattoo y a los profesionales que trabajan en él (tatuaje, eliminación de tatuajes con láser y piercing), y facilita los medios para contactar y pedir cita.',
          'Cada profesional presta sus servicios de forma independiente y es responsable de su propia actividad, presupuestos y atención a sus clientes.',
        ],
      },
      {
        h: '3. Propiedad intelectual e industrial',
        p: [
          'Los textos, el logotipo, las fotografías y los diseños que aparecen en esta web pertenecen al estudio o a los artistas que los han creado. Queda prohibida su reproducción, distribución o uso, total o parcial, sin autorización expresa de sus autores.',
        ],
      },
      {
        h: '4. Responsabilidad y enlaces',
        p: [
          'La web incluye enlaces y contenidos de terceros (Instagram, WhatsApp y Google Maps). El titular no se hace responsable del contenido ni de las políticas de esos servicios, que se rigen por sus propias condiciones.',
          'El titular procura que la información de la web sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad permanente del sitio.',
        ],
      },
      {
        h: '5. Legislación aplicable',
        p: [
          'Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de València, salvo que la normativa de consumidores establezca otro fuero.',
        ],
      },
    ],
  },

  privacidad: {
    titulo: 'Política de privacidad',
    secciones: [
      {
        h: '1. Responsable del tratamiento',
        p: ['Responsable de los datos personales que se traten a través de esta web:'],
        lista: datosTitular,
      },
      {
        h: '2. Qué datos tratamos',
        p: [
          'Esta web no tiene formularios ni registro de usuarios. Solo tratamos los datos que tú nos facilitas al contactarnos por WhatsApp, Instagram, teléfono o email: tu nombre, tu número o usuario, lo que nos cuentes y las imágenes de referencia que nos envíes.',
          'Además, al visitar la web, los proveedores que la hacen funcionar reciben datos técnicos como tu dirección IP y el tipo de navegador (ver apartado 6).',
        ],
      },
      {
        h: '3. Para qué los usamos',
        p: [
          'Para responder a tus consultas, preparar presupuestos y gestionar tus citas. No los usamos para enviarte publicidad ni elaboramos perfiles.',
        ],
      },
      {
        h: '4. Base legal',
        p: [
          'Tu consentimiento al contactarnos y la aplicación de medidas precontractuales a petición tuya, como un presupuesto o una cita (artículo 6.1.a y 6.1.b del RGPD). Los datos técnicos de la visita se tratan por interés legítimo, para que la web funcione y sea segura (artículo 6.1.f del RGPD).',
        ],
      },
      {
        h: '5. Cuánto tiempo los conservamos',
        p: [
          'El tiempo necesario para atender tu consulta. Si llegas a ser cliente, durante la relación y, después, el plazo que exijan las obligaciones legales (por ejemplo, fiscales). Cuando ya no hagan falta, se eliminan.',
        ],
      },
      {
        h: '6. Con quién se comparten',
        p: [
          'No cedemos tus datos a terceros salvo obligación legal. Para que la web y el contacto funcionen, intervienen estos proveedores:',
        ],
        lista: [
          'Vercel Inc. (EE. UU.): alojamiento de la web.',
          'Google LLC (EE. UU.): tipografías de Google Fonts y, solo si pulsas "Ver mapa", el mapa de Google Maps.',
          'Meta Platforms (EE. UU. / Irlanda): WhatsApp e Instagram; las imágenes de la sección de trabajos se cargan desde los servidores de Instagram.',
        ],
        pie: [
          'Las transferencias internacionales a EE. UU. están amparadas en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
        ],
      },
      {
        h: '7. Tus derechos',
        p: [
          `Puedes pedir el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, solicitar su limitación o su portabilidad y retirar tu consentimiento en cualquier momento. Escríbenos a ${TITULAR.email} indicando "Protección de datos" en el asunto.`,
          'Si consideras que no hemos atendido bien tu solicitud, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).',
        ],
      },
    ],
  },

  cookies: {
    titulo: 'Política de cookies',
    secciones: [
      {
        h: '1. Cookies propias',
        p: [
          'Esta web no utiliza cookies propias, ni de análisis ni de publicidad. Tampoco guarda información en tu navegador.',
        ],
      },
      {
        h: '2. Cookies de terceros',
        p: [
          'El mapa de Google Maps de la sección de contacto solo se carga si pulsas "Ver mapa". Al hacerlo, aceptas que Google pueda instalar sus propias cookies en tu navegador. Puedes consultar cómo las usa en policies.google.com/technologies/cookies.',
        ],
      },
      {
        h: '3. Cómo gestionarlas',
        p: [
          'Puedes bloquear o borrar las cookies desde la configuración de tu navegador (Chrome, Firefox, Safari, Edge…). Si las bloqueas, la web seguirá funcionando con normalidad, aunque es posible que el mapa no se muestre al pulsar "Ver mapa".',
        ],
      },
    ],
  },
}
