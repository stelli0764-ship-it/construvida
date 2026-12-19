import { mkdirSync, cpSync, writeFileSync } from 'node:fs'

const domain =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  'http://localhost:4173'
const origin = new URL(domain).origin
const phone = '317 668 0394'
const email = 'serviciocliente@ipsconstruvida.com'
const address = 'Calle 34 # 35-54, El Prado, Bucaramanga'
const map = 'https://www.google.com/maps?q=' + encodeURIComponent('Calle 34 #35-54, Bucaramanga, Colombia')
const wa = (msg = 'Hola, quisiera información sobre la atención en la IPS.') =>
  'https://wa.me/573176680394?text=' + encodeURIComponent(msg)
const external = 'target="_blank" rel="noopener noreferrer"'
const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  up: 'M5 19 19 5M6 5h13v13',
  down: 'm6 9 6 6 6-6',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  phone: 'M5 3h3l2 5-2.5 2.5a16 16 0 0 0 6 6L16 14l5 2v3q0 3-4 2C10 20 4 14 3 7Q2 3 5 3Z',
  mail: 'M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2Zm-2 2 10 7 10-7',
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  pulse: 'M1 12h6l3-9 4 18 3-9h6',
  bandage:
    'M3 13 13 3a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4L11 21a3 3 0 0 1-4 0l-4-4a3 3 0 0 1 0-4ZM6 10l8 8m-4-12 8 8M10 12h.1M12 10h.1M12 14h.1M14 12h.1',
  heart: 'M20 13c6-8-3-14-8-7C7-1-2 5 4 13l8 8 8-8ZM6 12h3l2-4 2 8 2-4h3',
  pill: 'M4 12 12 4a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8',
  ribbon:
    'M7 7c1-6 9-6 10 0 1 4-8 12-11 15l-2-4C9 14 15 7 15 4M9 4c0 2 1 3 3 5m-5-2q-1 2 2 6m6 0 5 5-2 4-6-6',
  shield: 'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5ZM8 12l3 3 5-6',
  chat: 'M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5ZM8 12h.1M12 12h.1M16 12h.1',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  instagram:
    'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M17.6 6.5h.1',
  facebook: 'M14 22V13h3l.6-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9Z',
}
const icon = (id) =>
  id === 'wa'
    ? '<img class="ico" src="/img/whatsapp.svg" alt="">'
    : `<svg class="ico ${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`
const logo =
  '<a class="logo" href="/"><img src="/img/logo.svg" width="988" height="377" alt="Constructores de Vida &amp; Salud IPS, inicio"></a>'
const social = ['facebook', 'instagram']
  .map(
    (id) =>
      `<span title="${id} · Próximamente" aria-label="${id}, próximamente" role="img">${icon(id)}</span>`,
  )
  .join('')
const book = (label = 'Solicitar cita') =>
  `<button type="button" class="btn" data-book>${icon('calendar')}${label}</button>`
const link = (url, label, style = 'more') => `<a class="${style}" href="${url}">${label} ${icon('arrow')}</a>`
const pic = (img, alt, lazy = true, sizes = '(max-width: 740px) 90vw, min(46vw, 600px)') => {
  const product = typeof img === 'number'
  const width = product ? 1000 : ['consulta', 'heridas'].includes(img) ? 1672 : 1680
  const small = product ? 512 : 840
  if (product) sizes = '(max-width: 600px) 28vw, (max-width: 900px) 44vw, 310px'
  return `<img src="/img/${img}.webp" srcset="/img/${img}-${small}.webp ${small}w, /img/${img}.webp ${width}w" sizes="${sizes}" width="${width}" height="${product ? 1000 : width === 1672 ? 941 : 945}" alt="${alt}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`
}
const intro = (tag, title, lead = '') =>
  `<div class="label">${icon('pulse')}${tag}</div><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}`
const services = [
  {
    name: 'Clínica de heridas',
    url: '/servicios/clinica-de-heridas/',
    ico: 'bandage',
    img: 'heridas',
    alt: 'Profesional de enfermería colocando una venda en el antebrazo',
    desc: 'Valoración, curaciones y seguimiento de heridas quirúrgicas, crónicas y úlceras en Bucaramanga.',
    title: 'Cuidado especializado <em>de heridas</em>',
    label: 'Solicitar valoración',
    areas: [
      [
        'Heridas posquirúrgicas',
        'Revisión de la zona operada y orientación sobre el cuidado indicado por tu equipo de cirugía.',
      ],
      [
        'Heridas crónicas',
        'Valoración de heridas que tardan en cerrar y seguimiento de los cambios entre consultas.',
      ],
      [
        'Úlceras venosas y arteriales',
        'Evaluación de la lesión y de los factores que pueden afectar la recuperación.',
      ],
    ],
    steps: [
      [
        'Valoración inicial',
        'Escuchamos tus inquietudes y revisamos la herida y tus antecedentes en consulta.',
      ],
      [
        'Plan de manejo',
        'El equipo te explica las curaciones, los insumos y los cuidados que corresponden a tu caso.',
      ],
      ['Seguimiento', 'Revisamos la evolución y acordamos los ajustes y la próxima visita.'],
    ],
    faq: [
      [
        '¿Puedo consultar después de una cirugía?',
        'Sí. Confirma con la IPS la disponibilidad de valoración y lleva las indicaciones de tu cirujano.',
      ],
      [
        '¿Cuántas curaciones voy a necesitar?',
        'La frecuencia depende de la valoración y de cómo evolucione la herida. El equipo te orientará en cada control.',
      ],
    ],
  },
  {
    name: 'Salud sexual',
    url: '/servicios/salud-sexual/',
    ico: 'heart',
    img: 'orientacion',
    alt: 'Doctora conversando en privado con una paciente',
    desc: 'Orientación confidencial sobre prevención, pruebas de infecciones de transmisión sexual (ITS) y atención integral del VIH.',
    title: 'Tu salud sexual, <em>en confianza</em>',
    label: 'Solicitar consulta',
    areas: [
      ['Prevención de ITS', 'Habla de tus dudas y conoce opciones de prevención que se adapten a tu vida.'],
      [
        'Valoración y pruebas',
        'En una consulta privada puedes revisar con el profesional qué pruebas son adecuadas y cuándo realizarlas.',
      ],
      [
        'Tratamiento y control',
        'El equipo te ayuda a entender los resultados y a definir el manejo y seguimiento que necesites.',
      ],
    ],
    faq: [
      [
        '¿Qué incluye la atención del VIH en Salud sexual?',
        'El <a href="#atencion-vih"><u>programa de atención integral del VIH</u></a> incluye consulta de infectología y seguimiento. Puedes pedir una cita sin explicar el motivo por chat.',
      ],
      [
        '¿Puedo pedir una cita sin explicar el motivo?',
        'Sí. Usa el mensaje general de solicitud y reserva los detalles personales para la consulta.',
      ],
      [
        '¿Puedo consultar sobre prevención del VIH?',
        'Puedes solicitar orientación sobre pruebas, prevención y opciones como la profilaxis previa a la exposición (PrEP).',
      ],
      [
        '¿Puedo continuar mi atención si vengo de otra institución?',
        'Consulta los convenios y requisitos de ingreso directamente con la IPS antes de trasladarte.',
      ],
      [
        '¿Necesito enviar mis resultados por mensaje?',
        'No. Guarda los resultados para la consulta o para un canal clínico seguro que la IPS te indique.',
      ],
    ],
  },
  {
    name: 'Medicamentos',
    url: '/servicios/medicamentos/',
    ico: 'pill',
    img: 'medicamentos',
    alt: 'Profesional de farmacia revisando la etiqueta de un frasco',
    desc: 'Consulta con la IPS la disponibilidad, los requisitos y los puntos de entrega de medicamentos en Bucaramanga.',
    title: 'Orientación sobre <em>medicamentos</em>',
    areas: [
      ['Disponibilidad', 'Pregunta si la IPS gestiona el medicamento que buscas y cómo confirmar su disponibilidad.'],
      ['Documentos', 'Confirma si necesitas fórmula médica, autorización de tu EPS o documento de identidad.'],
      ['Lugar y horario', 'Antes de desplazarte, verifica con el equipo dónde y cuándo puedes recogerlo.'],
    ],
    faq: [
      [
        '¿Cómo consulto si hay un medicamento disponible?',
        `Llama al ${phone} o escribe por WhatsApp para confirmar si la IPS gestiona el medicamento y si está disponible. La web no muestra inventario en tiempo real.`,
      ],
      [
        '¿Dónde y cuándo puedo recoger mis medicamentos?',
        'Confirma con la IPS el punto de entrega, la fecha y el horario antes de desplazarte. Pregunta si tu pedido ya está listo.',
      ],
      [
        '¿Qué documentos necesito para retirar un medicamento?',
        'Pregunta a la IPS si debes presentar tu documento de identidad, la fórmula médica o una autorización de tu EPS.',
      ],
      ['¿Debo enviar mi fórmula por WhatsApp?', 'Evita enviar fotos de fórmulas o datos clínicos. Pregunta al equipo qué canal usar para presentar tus documentos.'],
      [
        '¿Mi EPS cubre el medicamento?',
        'Consulta la cobertura y las autorizaciones con tu EPS. La IPS puede orientarte sobre el trámite y los posibles costos.',
      ],
      ['¿Puedo comprar medicamentos en esta página?', 'No. La web ofrece orientación y canales de contacto. No procesa pedidos ni pagos.'],
    ],
  },
]
const [wounds, sexual, medicines] = services
const hiv = {
  name: 'Atención integral del VIH',
  url: sexual.url + '#atencion-vih',
  alt: 'Profesional médico escuchando a una paciente',
}
const serviceLinks = services.map((s) => `<a href="${s.url}">${s.name}</a>`).join('')
const pages = new Map()
const navigation = [
  ['/', 'Inicio'],
  ['/nosotros/', 'Nosotros'],
  ['/servicios/', 'Servicios'],
  ['/productos/', 'Productos'],
  ['/blog/', 'Blog'],
  ['/contacto/', 'Contacto'],
]
const header = (url) => `<a class="skip" href="#contenido">Saltar al contenido</a>
<div class="utility"><div class="wrap">
<a href="${map}" ${external}>${icon('pin')}<span>Calle 34 # 35-54, El Prado, Bucaramanga</span></a>
<a href="tel:+573176680394">${icon('phone')} ${phone}</a>
<a href="mailto:${email}">${icon('mail')} ${email}</a><div class="social">${social}</div>
</div></div>
<header><div class="wrap">${logo}<nav id="nav" aria-label="Principal">${navigation
  .map(([href, name]) => {
    const item = `<a href="${href}" ${url === href ? 'aria-current="page"' : href !== '/' && url.startsWith(href) ? 'aria-current="true"' : ''}>${name}</a>`
    return name === 'Servicios'
      ? `<div class="nav-group">${item}<button aria-label="Desplegar servicios" aria-controls="sub" aria-expanded="false">${icon('down')}</button><div id="sub" hidden>${serviceLinks}</div></div>`
      : item
  })
  .join(
    '',
  )}</nav>${book()}<button class="menu" aria-controls="nav" aria-expanded="false" aria-label="Menú principal">${icon('menu')}${icon('close')}</button></div></header>`
const footer = `<footer><div class="wrap"><div class="foot-grid">
<div>${logo}<p>Constructores de Vida y Salud E.U.<br>NIT 900101767-9</p><div class="social">${social} Redes próximamente</div></div>
<div><b>Nuestra IPS</b>${navigation
  .slice(1)
  .map(([url, name]) => `<a href="${url}">${name}</a>`)
  .join('')}</div>
<div><b>Servicios</b>${serviceLinks}<a href="/contacto/#preguntas">Preguntas frecuentes</a></div>
<div><b>Contacto</b><a href="${map}" ${external}>${address}</a><a href="tel:+573176680394">${phone}</a><a href="mailto:${email}">${email}</a><a href="${wa()}" ${external}>WhatsApp ${icon('up')}</a>Horario por confirmar</div>
</div><div class="fine"><span>© ${new Date().getFullYear()} Constructores de Vida &amp; Salud IPS</span><a href="/privacidad/">Privacidad y uso del sitio</a></div>
<small>Demo informativa · Fotografías ilustrativas. Contenidos, servicios y datos de contacto sujetos a validación de la IPS.</small></div></footer>`
const commonFAQ = [
  [
    '¿Cómo solicito una cita?',
    `Escríbenos por WhatsApp o llama al ${phone}. El equipo te confirmará la disponibilidad y los requisitos para tu visita.`,
  ],
  [
    '¿Qué debo llevar a la consulta?',
    'Ten a mano tu documento de identidad y confirma si necesitas una orden o autorización. Lleva tus resultados anteriores a la consulta, sin enviarlos por chat.',
  ],
  [
    '¿Atienden a través de mi EPS?',
    'Los convenios pueden variar según el servicio. Consulta con la IPS la cobertura de tu entidad y las opciones de atención particular.',
  ],
  ['¿Dónde están ubicados?', `Estamos en la ${address}. Confirma el horario antes de desplazarte.`],
  [
    '¿Cómo pido una cita de Salud sexual?',
    `Puedes pedir una cita sin indicar el motivo. En <a href="${sexual.url}"><u>Salud sexual</u></a> encontrarás orientación sobre prevención, pruebas de ITS y atención integral del VIH.`,
  ],
  ...medicines.faq.slice(0, 2),
]
const faq = (questions = commonFAQ) =>
  `<section class="wrap block split faq" id="preguntas"><div>${intro('Resolvemos tus dudas', 'Preguntas frecuentes')}${link('/contacto/#mensaje', 'Contactar a la IPS')}</div><div>${questions.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
const contact = `<section class="tint" id="ubicacion"><div class="wrap block split location"><div>${intro('Visítanos', 'Nuestra sede en Bucaramanga')}
<a href="${map}" ${external}>${icon('pin')}${address}</a><a href="tel:+573176680394">${icon('phone')}${phone}</a>
<a href="mailto:${email}">${icon('mail')}${email}</a><p>${icon('clock')}Horario de atención por confirmar</p>
<a class="btn" href="${map}" ${external}>Cómo llegar ${icon('up')}</a></div>
<iframe loading="lazy" referrerpolicy="no-referrer" title="Sede de Vida &amp; Salud IPS en Google Maps" data-src="${map}&amp;z=17&amp;hl=es&amp;output=embed" allowfullscreen></iframe></div></section>`
const rowList = (items) =>
  `<div class="rows">${items.map(([name, info], i) => `<div><span>0${i + 1}</span><div><h3>${name}</h3><p>${info}</p></div></div>`).join('')}</div>`
const cta = `<aside class="wrap block"><div class="cta"><div><h2>¿Hablamos de tu cita?</h2><p>Elige cómo comunicarte con nuestro equipo.</p></div>${book('Solicitar una cita')}</div></aside>`
const advantages = `<section class="wrap block split about">${pic('equipo', 'Consulta médica con un especialista')}<div>${intro('Constructores de Vida &amp; Salud', 'Cuidamos de ti en cada consulta')}
${rowList([
  ['Trato humano', 'Te escuchamos sin juzgar y resolvemos tus dudas con palabras sencillas.'],
  ['Privacidad', 'Los detalles de tu salud se conversan en consulta, en un espacio de confianza.'],
  [
    'Equipo interdisciplinario',
    'El equipo de medicina, enfermería y nutrición coordina tu atención según tus necesidades.',
  ],
])}
${link('/nosotros/', 'Conoce nuestra IPS')}</div></section>`
const slides = [
  [
    'consulta',
    'Médica escuchando a una paciente en consulta',
    'Vida &amp; Salud IPS · Bucaramanga',
    'Cuidamos tu salud<br> <em>con sentido humano.</em>',
    'Clínica de heridas, salud sexual y orientación sobre medicamentos en Bucaramanga.',
    '/servicios/',
    'Ver servicios',
  ],
  ...[wounds, sexual].map((s) => [
    s.img,
    s.alt,
    s.name,
    s.title.replace(' <em>', '<br><em>'),
    s.desc,
    s.url,
    'Ver servicio',
  ]),
]
const hero = `<section class="hero" aria-label="Atención en Vida &amp; Salud IPS" aria-roledescription="carrusel">
<div aria-live="polite">${slides
  .map(
    (
      [img, alt, tag, title, desc, url, label],
      i,
    ) => `<div class="slide" ${i ? 'hidden' : ''}>${pic(img, alt, !!i, '(max-width: 740px) 100vw, max(71vw, 960px)')}
<div class="wrap"><div class="label">${icon('pulse')}${tag}</div><${i ? 'h2' : 'h1'}>${title}</${i ? 'h2' : 'h1'}><p>${desc}</p>
<div class="actions">${book('Solicitar una cita')}${link(url, label, 'btn outline')}</div></div></div>`,
  )
  .join('')}</div>
<div class="wrap controls"><button aria-label="Anterior" data-step="-1">${icon('arrow')}</button>
${slides.map((s, i) => `<button aria-label="Mostrar ${s[2]}" aria-pressed="${i === 0}" data-index="${i}"></button>`).join('')}
<button aria-label="Siguiente" data-step="1">${icon('arrow')}</button></div></section>`
const strip = `<nav class="wrap strip" aria-label="Líneas de atención">${services.map((s) => `<a href="${s.url}"><span>${icon(s.ico)}</span><div><h2>${s.name}</h2>Conocer servicio ${icon('arrow')}</div></a>`).join('')}</nav>`
const banner = (
  tag,
  title,
  desc,
  img,
  actions = '',
  alt = '',
) => `<section class="banner${img ? ' with-img' : ''}"><div class="wrap"><div>
<div class="label">${icon('pulse')}${tag}</div><h1>${title}</h1><p>${desc}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>
${img ? pic(img, alt, false) : ''}</div></section>`
const page = (url, title, desc, body, img = 'consulta') => pages.set(url, { title, desc, body, img })
page(
  '/',
  'IPS Construvida | Heridas, salud sexual y medicamentos en Bucaramanga',
  'Conoce la clínica de heridas, los servicios de salud sexual y la orientación sobre medicamentos de Construvida en Bucaramanga. Contáctanos por teléfono o WhatsApp.',
  hero + strip + advantages + contact + faq() + cta,
)
const aboutDesc =
  'Somos Constructores de Vida y Salud, una IPS privada de Bucaramanga dedicada a la atención de personas con enfermedades crónicas e infecciosas.'
page(
  '/nosotros/',
  'Quiénes somos en Construvida',
  aboutDesc,
  banner(
    'Nuestra institución',
    'Somos<br><em>Vida &amp; Salud IPS</em>',
    aboutDesc,
    'sede',
    link('/servicios/', 'Explorar servicios', 'btn'),
    'Imagen ilustrativa de un centro médico',
  ) +
    `<section class="wrap block split"><div>${intro('Nuestra misión', 'Atención que respeta tu historia', 'Trabajamos en promoción, prevención, diagnóstico, tratamiento y rehabilitación. Queremos que cada persona entienda sus opciones y participe en las decisiones sobre su salud.')}</div>
 ${rowList([
   [
     'Nuestro equipo',
     'Profesionales de infectología, medicina general, enfermería, trabajo social y nutrición acompañan al paciente y su familia.',
   ],
   [
     'Visión a 2030',
     'Buscamos ser un referente en el oriente colombiano por nuestra atención de enfermedades crónicas e infecciosas.',
   ],
   [
     'Identificación institucional',
     'Constructores de Vida y Salud E.U. · NIT 900101767-9. La información de habilitación en REPS está pendiente de verificación.',
   ],
 ])}</section>` +
    contact +
    cta,
  'sede',
)
const servicesDesc =
  'Conoce las líneas de atención de la IPS y elige el servicio que quieres consultar en Bucaramanga.'
const cards = (items) =>
  `<div class="cards">${items.map((s, i) => `<a href="${s.url}" ${s.cat ? `data-category="${s.cat}"` : ''}>${pic(s.img, s.alt || s.related.alt, i > 0, '(max-width: 740px) 90vw, min(30vw, 400px)')}<div>${s.cat ? `<small>${s.cat}</small>` : ''}<h2>${s.name}</h2><p>${s.desc}</p><span class="more">${s.cat ? 'Leer artículo' : 'Conocer servicio'} ${icon('arrow')}</span></div></a>`).join('')}</div>`
page(
  '/servicios/',
  'Servicios médicos en Bucaramanga',
  servicesDesc,
  banner('Vida &amp; Salud IPS', 'Nuestros servicios', servicesDesc) +
    `<section class="wrap block">${cards(services)}</section>` +
    faq() +
    cta,
)
const hivBanner = `<section class="wrap split program" id="atencion-vih" aria-labelledby="vih-title">
  <div>
    <div class="label">${icon('ribbon')}Programa de salud sexual</div>
    <h2 id="vih-title">Atención integral del <em>VIH</em></h2>
    <p>En la consulta de infectología puedes revisar tu tratamiento, resolver dudas y organizar tus controles.</p>
    <p>Puedes pedir una cita sin indicar el motivo. Los detalles se conversan en privado.</p>
    ${book('Solicitar consulta')}
  </div>
  ${pic('equipo', hiv.alt)}
</section>`
const medicineContact = `<a class="btn" href="${wa('Hola, quisiera información sobre el servicio de medicamentos.')}" ${external}>${icon('wa')}Consultar por WhatsApp</a>`
for (const s of services) {
  const primary = s === medicines ? medicineContact : book(s.label)
  const secondary = s === sexual ? link('#atencion-vih', 'Atención del VIH') : link('/servicios/', 'Otros servicios')
  const related = s === wounds
    ? `<section class="tint"><div class="wrap block split"><div>${intro('De la consulta al control', '¿Cómo es el proceso de atención?')}${link('/productos/?categoria=Heridas', 'Ver insumos para heridas')}</div>${rowList(s.steps)}</div></section>`
    : ''
  page(
    s.url,
    s.name + ' en Bucaramanga',
    s.desc,
    banner(s.name, s.title, s.desc, s.img, primary + secondary, s.alt) +
      (s === sexual ? hivBanner : '') +
      `<section class="wrap block split"><div>${s === medicines
        ? intro('Antes de ir', '¿Qué necesitas confirmar?', 'La IPS te orienta por teléfono o WhatsApp. Reserva tus datos médicos para un canal privado.')
        : intro('Líneas de atención', s === wounds ? 'Tipos de heridas que atendemos' : '¿Cómo te acompañamos?', 'El alcance de cada servicio se confirma con la IPS antes de la cita.')}</div>${rowList(s.areas)}</section>` +
      related +
      faq(s === medicines ? s.faq : [...s.faq, commonFAQ[1], commonFAQ[2]]) +
      (s === medicines ? '' : cta),
    s.img,
  )
}
const filters = (
  cats,
  search = false,
) => `<div class="filters"><div role="group" aria-label="Filtrar por categoría">${['Todos', ...new Set(cats)].map((cat, i) => `<button data-filter="${cat}" aria-pressed="${!i}">${cat}</button>`).join('')}</div>
${search ? `<label>${icon('search')}<input type="search" aria-label="Buscar productos" placeholder="Buscar productos"></label>` : ''}</div><p class="results" role="status"></p>`
const products = [
  [5, 'Gasas estériles', 'Heridas', 'Paquete de 10 unidades', 'Compresas de algodón en sobres individuales.'],
  [
    6,
    'Apósitos absorbentes',
    'Heridas',
    'Caja de 5 unidades',
    'Cobertura con núcleo absorbente y superficie suave.',
  ],
  [
    10,
    'Guantes de examen',
    'Insumos médicos',
    'Caja de 100 unidades',
    'Guantes de nitrilo sin polvo, disponibles en varias tallas.',
  ],
  [7, 'Venda de gasa', 'Vendajes', 'Rollo de 5 cm × 4 m', 'Tejido ligero y flexible en rollo.'],
  [
    8,
    'Cinta médica',
    'Vendajes',
    'Rollo de 2,5 cm × 5 m',
    'Cinta adhesiva para fijación de material de curación.',
  ],
  [12, 'Apósito transparente', 'Heridas', 'Sobre de 1 unidad', 'Película flexible con bordes adhesivos.'],
  [13, 'Apósito hidrocoloide', 'Heridas', 'Caja de 3 unidades', 'Cobertura en lámina con distintas medidas.'],
  [14, 'Kit de curación', 'Insumos médicos', 'Estuche individual', 'Bandeja con pinza, gasas y aplicadores.'],
]
const productsDesc =
  'Explora insumos para el cuidado de heridas y consulta la disponibilidad directamente con la IPS.'
page(
  '/productos/',
  'Catálogo de productos e insumos médicos',
  productsDesc,
  banner('Catálogo de muestra', 'Productos para tu salud', productsDesc) +
    `<section class="wrap block listing">${filters(
      products.map((p) => p[2]),
      true,
    )}
 <div class="cards products">${products
   .map(
     ([
       id,
       name,
       cat,
       size,
       info,
     ]) => `<article data-category="${cat}">${pic(id, name)}<div><small>${cat} · Demo</small><h2>${name}</h2><p>${info}</p><strong>${size}</strong>
 <a class="more" href="${wa('Hola, ¿podrían confirmarme la disponibilidad de ' + name.toLowerCase() + '?')}" ${external}>Consultar disponibilidad ${icon('up')}</a></div></article>`,
   )
   .join('')}</div>
 <p class="notice">Referencias y presentaciones ficticias. Esta demo no ofrece venta en línea ni exhibe medicamentos.</p></section>`,
  '14',
)
const posts = [
  {
    name: 'Cómo preparar tu primera valoración de heridas',
    url: '/blog/primera-valoracion/',
    img: 'heridas',
    cat: 'Heridas',
    desc: 'Una guía para organizar tus documentos y las preguntas que quieres resolver con el equipo.',
    meta: 'Prepara tu primera consulta de heridas. Revisa qué documentos llevar y qué preguntar sobre las curaciones y los controles.',
    sections: [
      [
        'Antes de salir',
        'Confirma la hora, la dirección y los documentos que solicita tu entidad. Si vienes de una cirugía, reúne el informe de alta y las indicaciones que recibiste.',
      ],
      [
        'Haz una lista breve',
        'Anota cuándo apareció la herida y qué cambios has notado. Prepara una lista de los medicamentos que usas y de las alergias que conozcas. Reserva esos datos para el encuentro clínico.',
      ],
      [
        'Antes de volver a casa',
        'Pregunta qué cuidados se indicaron, cómo resolver dudas entre citas y cuándo debes regresar. Pide que te expliquen de nuevo cualquier paso que no haya quedado claro.',
      ],
    ],
    related: wounds,
  },
  {
    name: 'Preguntar por las pruebas de ITS',
    url: '/blog/pruebas-its/',
    img: 'orientacion',
    cat: 'Salud sexual',
    desc: 'Qué conversar con el profesional para tomar decisiones informadas sobre tu salud sexual.',
    meta: 'Preguntas para hablar con tu profesional de salud sobre las pruebas de ITS, el momento de realizarlas y la entrega de resultados.',
    sections: [
      [
        'Un espacio para tus preguntas',
        'Algunas infecciones de transmisión sexual no dan síntomas. Una conversación privada te permite preguntar si necesitas pruebas incluso cuando te sientes bien.',
      ],
      [
        'Qué prueba y en qué momento',
        'Las pruebas no son iguales para todas las infecciones. El profesional puede explicarte qué detecta cada una y si conviene repetirla más adelante.',
      ],
      [
        'Después de la prueba',
        'Pregunta cómo recibirás los resultados, quién te ayudará a interpretarlos y qué pasos siguen según el resultado.',
      ],
    ],
    source: 'sexually-transmitted-infections-%28stis%29',
    related: sexual,
  },
  {
    name: 'Tu red de apoyo durante la atención del VIH',
    url: '/blog/red-de-apoyo/',
    img: 'equipo',
    cat: 'Bienestar',
    desc: 'Ideas para hablar con tu equipo y elegir a quién involucrar en tu proceso de atención.',
    meta: 'Cómo elegir una red de apoyo durante la atención del VIH, organizar los controles y decidir qué información compartir.',
    sections: [
      [
        'Tú eliges a quién contarle',
        'Puedes pensar en personas con quienes te sientas a gusto y decidir cuánto quieres compartir. A veces basta con pedir ayuda para organizar una visita.',
      ],
      [
        'Apoyo en consulta',
        'Pregunta al equipo médico cómo organizar tus controles y qué información puedes compartir con quien te acompaña.',
      ],
      [
        'Organizar los controles',
        'Acuerda cómo recibir recordatorios de forma discreta. Si algo dificulta tu asistencia a las citas, coméntalo con el equipo para explorar alternativas.',
      ],
    ],
    source: 'hiv-aids',
    related: hiv,
  },
]
const blogDesc =
  'Guías breves para preparar tu consulta y conversar sobre salud sexual, bienestar y cuidado de heridas.'
page(
  '/blog/',
  'Blog de salud y bienestar',
  blogDesc,
  banner('Blog', 'Salud y bienestar', blogDesc) +
    `<section class="wrap block listing">${filters(posts.map((p) => p.cat))}${cards(posts)}<p class="notice">Contenido educativo provisional, pendiente de revisión por la IPS.</p></section>`,
)
for (const p of posts)
  page(
    p.url,
    p.name,
    p.meta,
    banner(p.cat, p.name, p.desc, p.img, link('/blog/', 'Todos los artículos'), p.related.alt) +
      `<article class="wrap block prose">${p.sections.map(([title, body]) => `<h2>${title}</h2><p>${body}</p>`).join('')}
 ${p.source ? `<a class="more" href="https://www.who.int/es/news-room/fact-sheets/detail/${p.source}" ${external}>Más información en la OMS ${icon('up')}</a>` : ''}
 <p class="notice">Artículo de muestra pendiente de revisión clínica. No sustituye una consulta profesional.</p>${link(p.related.url, p.related.name)}</article>`,
    p.img,
  )
const contactDesc =
  'Solicita una cita por teléfono o WhatsApp y consulta cómo llegar a nuestra sede en El Prado, Bucaramanga.'
const floating = `<div class="floating"><a href="${wa()}" aria-label="Escribir por WhatsApp" ${external}>${icon('wa')}</a>
<button aria-label="Asistente de Vida &amp; Salud" aria-controls="chat" aria-expanded="false">${icon('chat')}${icon('close')}</button></div>`
const contactForm = `<form id="mensaje" aria-label="Contacto" hidden>
  <div id="compose">
    <h2>Escríbenos</h2>
    <div class="fields">
      <label>Nombre <span>(opcional)</span>
        <input id="first-name" autocomplete="given-name" maxlength="50" placeholder="Tu nombre">
      </label>
      <label>Motivo de contacto
        <select id="reason" required>
          <option value="">Elige un motivo</option>
          <option>Citas</option><option>Horarios</option><option>Convenios</option><option>Tarifas</option>
          <option>Medicamentos</option><option>Productos</option><option>Información</option><option>Sugerencias</option>
        </select>
      </label>
    </div>
    <label for="question">Mensaje <span id="counter" aria-hidden="true">0 / 400</span></label>
    <textarea id="question" placeholder="¿En qué podemos ayudarte?" rows="4" maxlength="400" required aria-describedby="privacy"></textarea>
    <p id="privacy">${icon('shield')}Evita incluir datos médicos, documentos o resultados de exámenes.</p>
    <button class="btn" type="submit">Revisar mensaje ${icon('arrow')}</button>
  </div>
  <div id="review" hidden>
    <h2 tabindex="-1">Revisa tu mensaje</h2>
    <p id="draft"></p>
    <p>Elige dónde abrir el borrador. El mensaje solo se envía cuando lo confirmes en la aplicación.</p>
    <a class="btn" href="${wa('')}" ${external}>${icon('wa')}Abrir WhatsApp</a>
    <a class="btn outline" href="mailto:${email}">${icon('mail')}Abrir correo</a>
    <button type="button" class="more">Editar mensaje</button>
  </div>
</form>`
page(
  '/contacto/',
  'Contacto y citas en Bucaramanga',
  contactDesc,
  `<section class="banner reach"><div class="wrap">
    <div class="direct">
      <div class="label">${icon('pulse')}Contacto</div>
      <h1>Estamos para <em>escucharte</em></h1>
      <p>¿Tienes dudas sobre una cita, nuestros servicios o los convenios con tu EPS? Nuestro equipo te orienta.</p>
      <div class="actions">
        <a class="btn" href="${wa()}" ${external}>${icon('wa')}Escribir por WhatsApp</a>
        <a class="btn outline" href="tel:+573176680394">${icon('phone')}Llamar</a>
      </div>
      <a class="more" href="#ubicacion">${icon('pin')}Ver ubicación</a>
      ${floating}
    </div>
    ${contactForm}
  </div></section>` +
    contact +
    faq(),
)
page(
  '/privacidad/',
  'Privacidad y uso del sitio',
  'Información sobre el uso de la demo y la privacidad en los canales de contacto de la IPS.',
  banner(
    'Información institucional',
    'Privacidad y uso del sitio',
    'Esta versión es una demostración informativa.',
  ) +
    `<article class="wrap block prose"><h2>Tu información</h2><p>El asistente funciona en tu navegador con respuestas predefinidas. No envía las conversaciones a la IPS. No ingreses datos personales ni información clínica.</p><h2>Servicios externos</h2><p>El mapa integrado carga contenido de Google. Al usar WhatsApp o Google Maps, estos servicios pueden recibir datos técnicos como tu dirección IP y aplican sus propias políticas de privacidad.</p><h2>Alcance</h2><p>Esta web no realiza diagnósticos, confirma citas ni procesa pagos. La política institucional definitiva y los datos publicados están pendientes de validación por la IPS.</p>${link('/contacto/', 'Canales de contacto')}</article>`,
)

const assistance = `<dialog aria-labelledby="booking">
<button class="dismiss" aria-label="Cerrar">${icon('close')}</button>
<div class="label">${icon('calendar')}Citas</div><h2 id="booking">Solicita tu cita</h2>
<p>Elige un canal para consultar disponibilidad. Tu cita queda reservada cuando la IPS la confirme.</p>
<a class="btn" href="${wa('Hola, me gustaría solicitar una cita. ¿Qué horarios tienen disponibles?')}" ${external}>${icon('wa')}Escribir por WhatsApp</a>
<a class="btn outline" href="tel:+573176680394">${icon('phone')}Llamar al ${phone}</a>
<small>Para proteger tu privacidad, evita enviar historias clínicas, fotos o resultados por mensaje.</small></dialog>
<aside id="chat" aria-label="Asistente virtual" hidden>
<div class="chat-top">${icon('chat')}<div><b>Asistente Vida &amp; Salud</b><small>Respuestas automáticas</small></div><button aria-label="Cerrar chat">${icon('close')}</button></div>
<div class="talk" role="log"><p>¡Hola! ¿En qué te puedo orientar? Evita compartir datos personales o médicos.</p></div>
<div class="topics">${['Servicios', 'Citas', 'Medicamentos', 'Salud sexual', 'Ubicación', 'Horarios', 'EPS', 'Productos'].map((t) => `<button>${t}</button>`).join('')}</div>
<form><input type="text" maxlength="120" autocomplete="off" aria-label="Tu pregunta" placeholder="Escribe una pregunta…" required><button aria-label="Enviar pregunta">${icon('arrow')}</button></form></aside>`
cpSync('public', 'dist', { recursive: true })
for (const [url, { title, desc, body, img }] of pages) {
  const canonical = origin + url
  const metaTitle = url === '/' ? title : title + ' | Vida &amp; Salud IPS'
  const image = origin + '/img/' + img + '.webp'
  const service = services.find((s) => s.url === url)
  const post = posts.find((p) => p.url === url)
  const clinic = {
    '@id': origin + '/#ips',
    '@type': 'MedicalClinic',
    name: 'Constructores de Vida & Salud IPS',
    alternateName: 'IPS Construvida',
    url: origin + '/',
    logo: origin + '/img/logo.png?v=2',
    telephone: '+573176680394',
    email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 34 # 35-54, El Prado',
      addressLocality: 'Bucaramanga',
      addressRegion: 'Santander',
      addressCountry: 'CO',
    },
  }
  const graph = [clinic]
  if (service || post) {
    const parent = service ? '/servicios/' : '/blog/'
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: service ? 'Servicios' : 'Blog', item: origin + parent },
        { '@type': 'ListItem', position: 3, name: (service || post).name, item: canonical },
      ],
    }, {
      url: canonical,
      description: desc,
      image,
      ...(service
        ? { '@type': 'Service', name: service.name, provider: { '@id': clinic['@id'] } }
        : { '@type': 'BlogPosting', headline: post.name, inLanguage: 'es-CO', mainEntityOfPage: canonical }),
    })
  }
  mkdirSync('dist' + url, { recursive: true })
  writeFileSync(
    'dist' + url + 'index.html',
    `<!DOCTYPE html>
<html lang="es-CO"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${metaTitle}</title><meta name="description" content="${desc}">
<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#153A41">
<link rel="canonical" href="${canonical}"><link rel="icon" href="/img/icon.png?v=2">
<meta property="og:title" content="${metaTitle}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${image}">
<meta property="og:locale" content="es_CO"><meta property="og:type" content="${post ? 'article' : 'website'}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
<link rel="preload" href="/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=6"><script defer src="/site.js?v=7"></script>
</head><body>${header(url)}<main id="contenido">${body}</main>${footer}${url === '/contacto/' ? '' : floating}${assistance}</body></html>`,
  )
}
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages.keys()].map((url) => `<url><loc>${origin + url}</loc></url>`).join('')}</urlset>`,
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
const previous = 'dist/servicios/atencion-integral-vih'
mkdirSync(previous, { recursive: true })
writeFileSync(previous + '/index.html', `<!doctype html><html lang="es-CO"><meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=${hiv.url}"><link rel="canonical" href="${origin + sexual.url}">
<title>${hiv.name}</title><a href="${hiv.url}">${hiv.name}</a></html>`)
console.log(`${pages.size} páginas generadas para ${origin}`)
