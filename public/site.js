const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const menu = $('.menu'),
  sub = $('.nav-group button'),
  chat = $('[aria-controls=chat]')
function toggle(button, open = button.getAttribute('aria-expanded') !== 'true') {
  button.setAttribute('aria-expanded', String(open))
  if (button !== menu) $('#' + button.getAttribute('aria-controls')).hidden = !open
  if (button === menu && !open) toggle(sub, false)
  if (button === menu && open) {
    toggle(chat, false)
    $('#nav a').focus({ preventScroll: true })
  }
  if (button === chat) {
    chat.setAttribute('aria-label', open ? 'Cerrar asistente' : 'Asistente de Vida & Salud')
    if (open) {
      toggle(menu, false)
      $('.chat-top button').focus({ preventScroll: true })
    }
  }
}
for (const button of [menu, sub, chat]) button.onclick = () => toggle(button)
matchMedia('(max-width: 960px)').onchange = () => toggle(menu, false)
function closeOutside(e) {
  if (e.type === 'click' && e.target.closest('#chat a')) toggle(chat, false)
  if (!e.target.closest('.nav-group')) toggle(sub, false)
  if (!e.target.closest('header')) toggle(menu, false)
}
document.addEventListener('click', closeOutside)
document.addEventListener('focusin', closeOutside)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || $('dialog[open]')) return
  const active = [chat, sub, menu].find((b) => b.getAttribute('aria-expanded') === 'true')
  if (active) {
    toggle(active, false)
    active.focus()
  }
})
const dialog = $('dialog')
for (const button of all('[data-book]'))
  button.onclick = () => {
    toggle(chat, false)
    toggle(menu, false)
    dialog.showModal()
  }
$('.dismiss').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const { left, top, bottom, right } = dialog.getBoundingClientRect()
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close()
  }
}
const contactForm = $('#mensaje')
if (contactForm) {
  const question = $('#question')
  const whatsapp = $('#review a.btn')
  const email = $('#review a.outline')
  const waBase = whatsapp.href
  const mailBase = email.href

  question.oninput = () => {
    $('#counter').textContent = question.value.length + ' / ' + question.maxLength
    question.setCustomValidity(question.value.trim() ? '' : 'Escribe tu mensaje antes de continuar.')
  }
  contactForm.onsubmit = (event) => {
    event.preventDefault()
    const name = $('#first-name').value.trim()
    const reason = $('#reason').value
    const message = (name ? 'Hola, soy ' + name + '.' : 'Hola.') + '\n' + reason + '\n\n' + question.value.trim()
    $('#draft').textContent = message
    const body = encodeURIComponent(message)
    whatsapp.href = waBase + body
    email.href = mailBase + '?subject=' + encodeURIComponent(reason) + '&body=' + body
    $('#compose').hidden = true
    $('#review').hidden = false
    $('#review h2').focus()
  }
  $('#review button').onclick = () => {
    $('#review').hidden = true
    $('#compose').hidden = false
    question.focus()
  }
  contactForm.hidden = false
}
const slides = all('.slide')
for (const button of all('.controls button'))
  button.onclick = () => {
    const current = slides.findIndex((s) => !s.hidden)
    const index = Number(
      button.dataset.index ?? (current + Number(button.dataset.step) + slides.length) % slides.length,
    )
    slides.forEach((slide, i) => (slide.hidden = i !== index))
    all('[data-index]').forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)))
  }
const filters = all('[data-filter]')
if (filters.length) {
  const search = $('[type=search]')
  const items = all('[data-category]')
  const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim()
  const category = new URLSearchParams(location.search).get('categoria')
  let active = filters.find((f) => f.dataset.filter === category) || filters[0]
  function refresh() {
    const term = normalize(search?.value || '')
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f === active)))
    for (const item of items)
      item.hidden =
        (active !== filters[0] && item.dataset.category !== active.dataset.filter) ||
        !normalize(item.textContent).includes(term)
    const count = items.filter((item) => !item.hidden).length
    $('.results').textContent = count
      ? count + (count === 1 ? ' resultado' : ' resultados')
      : 'Sin resultados. Prueba otra categoría o cambia tu búsqueda.'
  }
  for (const button of filters)
    button.onclick = () => {
      active = button
      const url = new URL(location.href)
      if (active === filters[0]) url.searchParams.delete('categoria')
      else url.searchParams.set('categoria', active.dataset.filter)
      history.replaceState(null, '', url)
      refresh()
    }
  if (search) search.oninput = refresh
  refresh()
}
const medicineUrl = '/servicios/medicamentos/'
const sexualUrl = '/servicios/salud-sexual/'
const medicineAnswers = [
  [/^formula$|foto|adjunt|compart|(?:envi|mand|whatsapp).*?(?:formula|receta|document)|(?:formula|receta).*whatsapp/, 'Evita enviar fotos de la fórmula o datos clínicos por chat. Pregunta a la IPS por el canal para presentar tus documentos.'],
  [/document|llevar|requisito|present|formula|receta|autorizacion|papel|que necesito/, 'Confirma con la IPS si debes presentar identificación, fórmula médica o autorización de tu EPS.'],
  [/domicilio|envio/, 'La web no gestiona envíos. Pregunta a la IPS qué opciones de entrega hay para tu medicamento.'],
  [/eps|cubr|cobert|precio|cost|valor|pago|cuanto/, 'Consulta la cobertura y las autorizaciones con tu EPS. Pregunta a la IPS por el trámite y los posibles costos.'],
  [/compra|venta|venden|en linea/, 'Esta web no procesa compras ni pagos. Consulta directamente con la IPS cómo obtener tu medicamento.'],
  [/cuando|lugar|punto|entreg|recog|reclam|retir|horario|direccion|pedido/, 'Antes de ir, confirma con la IPS si tu medicamento está listo y pregunta por el punto de entrega, la fecha y el horario.'],
  [/disponi|tienen|hay|existencia|stock|inventario/, 'La web no muestra inventario en tiempo real. Llama al 317 668 0394 o escribe a la IPS por WhatsApp para confirmar disponibilidad.'],
]
const answers = [
  [
    /\b(vih|vhi|hiv|sida)\b|infectologia/,
    'En Salud sexual puedes consultar sobre prevención, pruebas y seguimiento del VIH. Pide tu cita sin explicar el motivo por chat.',
    'Atención del VIH en Salud sexual',
    sexualUrl + '#atencion-vih',
  ],
  [
    /cita privada|sin (explicar|decir|indicar|contar)|confidencial|enviar.*resultado/,
    'Puedes solicitar una cita sin explicar el motivo. Reserva tus resultados y datos clínicos para la consulta.',
    'Ver salud sexual',
    sexualUrl,
  ],
  [
    /sexual|\b(its|ets|prep)\b|prevencion|prueba/,
    'En Salud sexual puedes consultar en privado sobre prevención, pruebas de ITS y atención integral del VIH.',
    'Ver salud sexual',
    sexualUrl,
  ],
  [
    /cita|agend|reserv|turno|valoraci|cancel|reprogram/,
    'Solicita o cambia tu cita por WhatsApp o al 317 668 0394. Espera la confirmación del equipo.',
    'Canales de atención',
    '/contacto/',
  ],
  [
    /ubic|direccion|lleg|donde|mapa|sede/,
    'Estamos en la Calle 34 # 35-54, barrio El Prado, Bucaramanga.',
    'Ver mapa',
    '/contacto/#ubicacion',
  ],
  [
    /horario|abren|abierto|cierran|sabado|domingo/,
    'El horario está por confirmar. Llama al 317 668 0394 antes de ir.',
    'Llamar',
    'tel:+573176680394',
  ],
  [
    /eps|seguro|convenio|particular|precio|cost|valor|tarifa/,
    'La cobertura y el valor dependen del servicio y de tu entidad. Confirma directamente con la IPS.',
    'Consultar con la IPS',
    '/contacto/',
  ],
  [
    /product|catalog|gasas|insumo|venda/,
    'El catálogo es ilustrativo. Consulta disponibilidad directamente con la IPS.',
    'Explorar productos',
    '/productos/',
  ],
  [
    /herida|curacion|ulcera/,
    'La clínica de heridas ofrece valoración y seguimiento de heridas posquirúrgicas, crónicas y úlceras.',
    'Clínica de heridas',
    '/servicios/clinica-de-heridas/',
  ],
  [
    /servicio|especialidad|atienden/,
    'Puedes consultar por clínica de heridas, salud sexual y medicamentos.',
    'Explorar servicios',
    '/servicios/',
  ],
  [
    /document|llevar|requisito/,
    'Lleva tu identificación y confirma con la IPS si necesitas orden o autorización.',
    'Ver preguntas frecuentes',
    '/contacto/#preguntas',
  ],
  [
    /hola|buenas|gracias/,
    '¡Con gusto! Elige un tema o pregunta cómo llegar, qué llevar o cómo solicitar una cita.',
  ],
]
const talk = $('.talk')
const topics = $('.topics')
const mainTopics = all('.topics button').map(button => button.textContent)
const followUps = {
  '/servicios/': ['Clínica de heridas', 'Salud sexual', 'Medicamentos'],
  [sexualUrl]: ['Atención del VIH', 'Pruebas de ITS', 'Cita privada'],
  [medicineUrl]: ['Disponibilidad', 'Documentos', 'Entrega', 'Fórmula', 'EPS y costos', 'Compra en línea'],
}
let topic = ''
function showTopics(url = '') {
  const next = url.split('#')[0]
  if (next === topic) return
  topic = next
  const options = followUps[topic] ? [...followUps[topic], 'Volver'] : mainTopics
  const refocus = topics.contains(document.activeElement)
  topics.replaceChildren(...options.map(label => {
    const button = document.createElement('button')
    button.textContent = label
    return button
  }))
  topics.scrollLeft = 0
  if (refocus) topics.firstElementChild.focus({ preventScroll: true })
}
function answer(question) {
  const match = answers.find(([regex]) => regex.test(question))
  if (match?.[3]?.startsWith(sexualUrl)) return match.slice(1)
  const medicine = /medicamento|farmac|medicinas?\b|dispensaci|formulas?\b|receta|pastilla|punto de entrega/.test(question)
  const detail = medicineAnswers.find(([regex]) => regex.test(question))
  if (medicine || (topic === medicineUrl && detail && !/\bcitas?\b|herida|producto|insumo/.test(question))) {
    const message = detail?.[1] || '¿Qué necesitas saber sobre medicamentos? Elige una pregunta o consulta con la IPS por teléfono o WhatsApp.'
    return [message, 'Ver medicamentos', medicineUrl]
  }
  return match?.slice(1) || [
    'Solo respondo dudas generales. Para una consulta personal, habla con la IPS.',
    'Contactar',
    '/contacto/',
  ]
}
function reply(text) {
  const question = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const [message, label, href] = answer(question)
  const user = document.createElement('p'),
    bot = document.createElement('p')
  user.className = 'user'
  user.textContent = text
  bot.textContent = message
  if (href) {
    const link = document.createElement('a')
    link.href = href
    link.textContent = label
    bot.append(link)
  }
  talk.append(user, bot)
  showTopics(href)
  talk.scrollTop = talk.scrollHeight
}
$('#chat form').onsubmit = (e) => {
  e.preventDefault()
  const input = $('#chat input')
  if (input.value.trim()) reply(input.value.trim())
  input.value = ''
}
topics.onclick = (event) => {
  if (event.target.tagName !== 'BUTTON') return
  const label = event.target.textContent
  if (label === 'Volver') showTopics()
  else reply(label)
}
$('.chat-top button').onclick = () => {
  toggle(chat, false)
  chat.focus()
}

const mapFrame = $('.location iframe[data-src]')
if (mapFrame) {
  const loadMap = () => (mapFrame.src = mapFrame.dataset.src)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      loadMap()
    }, { rootMargin: '180px' })
    observer.observe(mapFrame)
  } else loadMap()
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)')
if (motion.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
  const dock = $('body > .floating')
  const inset = dock?.offsetWidth === document.documentElement.clientWidth ? dock.offsetHeight : 0
  const reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue
      reveal.unobserve(target)
      // Evita animar el contenido que ya se está leyendo tras un salto o un cambio de foco.
      if (!motion.matches || boundingClientRect.top < innerHeight * 0.6 || target.matches(':focus-within')) continue
      target.animate(
        [{ opacity: 0.4, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
        { duration: 340, easing: 'ease-out' },
      )
    }
  }, { rootMargin: `0px 0px -${inset}px` })
  for (const item of all('main .split > *, .cards > *, .cta')) {
    if (item.getBoundingClientRect().top >= innerHeight - inset) reveal.observe(item)
  }
}
