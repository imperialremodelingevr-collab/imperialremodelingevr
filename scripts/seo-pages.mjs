// Despues de `vite build`: crea dist/<ruta>/index.html con titulo, descripcion,
// canonical y Open Graph propios de cada pagina (version en ingles).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ROUTES, SITE } from '../src/seo/routes.js'

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const base = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Contenido visible en el HTML (sin JavaScript) para buscadores y asistentes de IA.
// React lo reemplaza al cargar (createRoot), asi que no hay conflicto de hidratacion.
const H1 = {
  '/': 'Kitchen & Bathroom Remodeling in Dallas–Fort Worth',
  '/services': 'Remodeling Services in Dallas–Fort Worth',
  '/about': 'About Imperial Remodeling EVR',
  '/gallery': 'Remodeling Project Gallery',
  '/reviews': 'Real Remodeling Projects in Dallas–Fort Worth',
  '/contact': 'Request a Free Remodeling Estimate',
}
const NAV = [['/', 'Home'], ['/services', 'Services'], ['/gallery', 'Gallery'], ['/reviews', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']]

function staticBody(route) {
  const { desc } = ROUTES[route].en
  const nav = NAV.map(([r, l]) => `<a href="${r}">${l}</a>`).join(' · ')
  return `<div id="root"><main style="background:#080808;color:#f2ede0;font-family:sans-serif;padding:32px;min-height:100vh">
<nav>${nav}</nav>
<h1>${esc(H1[route])}</h1>
<p>${esc(desc)}</p>
<h2>Services</h2>
<ul><li>Kitchen remodeling</li><li>Bathroom remodeling</li><li>Epoxy flooring</li><li>Painting</li><li>Electrical</li><li>Plumbing</li></ul>
<h2>Service area</h2>
<p>Dallas, Plano, Frisco, Allen, Richardson, McKinney, Garland, Irving and the Dallas–Fort Worth Metroplex.</p>
<h2>Contact</h2>
<p>Imperial Remodeling EVR — licensed and insured general contractor. Bilingual (English / Español). Free estimates. Phone: <a href="tel:+12145171951">214-517-1951</a>. Monday–Saturday, 8:00 AM–6:00 PM.</p>
</main></div>`
}

function render(route) {
  const { title, desc } = ROUTES[route].en
  const url = SITE + (route === '/' ? '/' : route)
  let html = base
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error('No encontre ' + re + ' en index.html')
    html = html.replace(re, to)
  }
  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  swap(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(desc)}" />`)
  swap(/<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${esc(title)}" />`)
  swap(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(desc)}" />`)
  swap(/<meta\s+property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${url}" />`)
  swap(/<link\s+rel="canonical"[\s\S]*?\/>/, `<link rel="canonical" href="${url}" />`)
  swap(/<div id="root"><\/div>/, staticBody(route))
  return html
}

let n = 0
for (const route of Object.keys(ROUTES)) {
  const html = render(route)
  if (route === '/') fs.writeFileSync(path.join(dist, 'index.html'), html)
  else {
    const dir = path.join(dist, route.slice(1))
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'index.html'), html)
  }
  n++
}
// Sitemap generado desde las mismas rutas: se actualiza en cada build.
const today = new Date().toISOString().slice(0, 10)
const prio = { '/': '1.0', '/services': '0.9', '/contact': '0.9', '/gallery': '0.7', '/about': '0.7', '/reviews': '0.6' }
const urls = Object.keys(ROUTES).map((route) => {
  const loc = SITE + (route === '/' ? '/' : route)
  return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${prio[route] ?? '0.5'}</priority></url>`
})
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
)

console.log(`seo-pages: ${n} paginas generadas + sitemap.xml`)
