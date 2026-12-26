import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises'
import { routes, render } from '../.work/ssr/render.js'

const live = !!process.env.SITE_URL
const base = new URL(process.env.SITE_URL || 'http://localhost:4173')
if (live && (base.protocol !== 'https:' || base.href !== base.origin + '/'))
  throw Error('Use the HTTPS site origin as SITE_URL')
const origin = base.origin
const template = await readFile('dist/index.html', 'utf8')
for (const route of routes) {
  const { meta, body } = render(route, origin, live)
  const html = template
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
  if (!html.includes('<h1') || !html.includes('canonical')) throw Error('Missing prerender on ' + route)
  await mkdir('dist' + route, { recursive: true })
  await writeFile('dist' + route + 'index.html', html)
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map((route) => '<url><loc>' + origin + route + '</loc></url>').join('\n') +
    '\n</urlset>',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\n' + (live ? 'Allow: /\nSitemap: ' + origin + '/sitemap.xml' : 'Disallow: /') + '\n',
)
for (const font of ['manrope', 'dm-sans'])
  await copyFile(
    'node_modules/@fontsource-variable/' + font + '/LICENSE',
    'dist/' + font + '-LICENSE.txt',
  )
console.log('Rendered', routes.length, 'pages for', origin, live ? '(indexable)' : '(demo, noindex)')
