import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const read = (path) => readFileSync('dist' + path, 'utf8')
const pages = new Set([...read('/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
const titles = new Set()
const descriptions = new Set()
for (const url of pages) {
  const html = read(new URL(url).pathname + 'index.html')
  assert.doesNotMatch(html, /psicolog|apoyo emocional|atencion-integral-vih/i)
  assert.equal(html.match(/<h1>/g)?.length, 1, url)
  assert(html.includes(`rel="canonical" href="${url}"`), url)
  const description = html.match(/name="description" content="([^"]+)"/)?.[1]
  assert(description && !descriptions.has(description), url)
  descriptions.add(description)
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  assert(graph.some((item) => item['@type'] === 'MedicalClinic'), url)
  const [, section, detail] = new URL(url).pathname.split('/')
  if (detail) {
    const type = section === 'blog' ? 'BlogPosting' : 'Service'
    assert(graph.some((item) => item['@type'] === type && item.url === url), url)
    assert.equal(graph.find((item) => item['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, url)
  }
  for (const [, sources] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const src of sources.split(', ')) assert(existsSync('dist' + src.split(' ')[0]), src)
  }
  assert.doesNotMatch(html, /<img [^>]*\.webp[^>]*alt="(?:undefined)?"/)
  const title = html.match(/<title>(.+?)<\/title>/)[1]
  assert(!titles.has(title), title)
  titles.add(title)
  for (const [, id] of html.matchAll(/aria-controls="([^"]+)"/g)) {
    assert.equal(html.split(`id="${id}"`).length, 2, `${url} #${id}`)
  }
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const { pathname, hash } = new URL(href, url)
    if (!pathname.endsWith('/')) assert(existsSync('dist' + pathname), href)
    else {
      assert(pages.has(new URL(pathname, url).href), href)
      if (hash) assert(read(pathname + 'index.html').includes(`id="${hash.slice(1)}"`), href)
    }
  }
}
assert(pages.size >= 13)
const strip = read('/index.html').match(/<nav class="wrap strip".*?<\/nav>/)[0]
assert.deepEqual([...strip.matchAll(/<h2>(.*?)<\/h2>/g)].map(m => m[1]), ['Clínica de heridas', 'Salud sexual', 'Medicamentos'])
assert.match(read('/servicios/salud-sexual/index.html'), /id="atencion-vih"[\s\S]*Atención integral del <em>VIH/)
assert.match(read('/servicios/atencion-integral-vih/index.html'), /url=\/servicios\/salud-sexual\/#atencion-vih/)
const contact = read('/contacto/index.html')
for (const path of ['/', '/contacto/', '/servicios/']) {
  const html = read(path + 'index.html')
  const topics = html.match(/<div class="topics">(.*?)<\/div>/)[1]
  assert.match(topics, /Medicamentos/)
  assert.match(topics, /Salud sexual/)
  assert.doesNotMatch(topics, /VIH/)
  assert.match(html, /<summary>¿Cómo consulto si hay un medicamento disponible\?/)
}
assert.match(read('/servicios/salud-sexual/index.html'), /<summary>[^<]*VIH en Salud sexual\?<\/summary><p>.*href="#atencion-vih"/)
assert.match(read('/servicios/medicamentos/index.html'), /<summary>¿Qué documentos necesito para retirar un medicamento\?/)
assert.match(contact, /<form id="mensaje"[^>]*>[\s\S]*<textarea id="question"[^>]*required/)
assert.match(contact, /id="review" hidden>[\s\S]*href="https:\/\/wa.me\/573176680394\?text="[\s\S]*href="mailto:serviciocliente@ipsconstruvida.com"/)
assert.equal(contact.match(/aria-controls="chat"/g)?.length, 1)
console.log('Enlaces internos, recursos y metadatos verificados.')
