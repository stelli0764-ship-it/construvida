import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const read = (path) => readFileSync('dist' + path, 'utf8')
const pages = new Set([...read('/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
const titles = new Set()
for (const url of pages) {
  const html = read(new URL(url).pathname + 'index.html')
  assert.equal(html.match(/<h1>/g)?.length, 1, url)
  assert(html.includes(`rel="canonical" href="${url}"`), url)
  assert.match(html, /name="description" content="[^"]+"/)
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
const contact = read('/contacto/index.html')
assert.match(contact, /<form id="mensaje"[^>]*>[\s\S]*<textarea id="question"[^>]*required/)
assert.match(contact, /id="review" hidden>[\s\S]*href="https:\/\/wa.me\/573176680394\?text="[\s\S]*href="mailto:serviciocliente@ipsconstruvida.com"/)
assert.equal(contact.match(/aria-controls="chat"/g)?.length, 1)
console.log('Enlaces internos, recursos y metadatos verificados.')
