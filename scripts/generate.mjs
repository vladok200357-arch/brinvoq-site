import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { routes, renderPage } from '../src/render.js';
import { site } from '../src/data/config.js';

const base = (process.env.BASE_PATH || '/').replace(/\/$/,'');
for(const route of routes) {
  const path = route.path==='/404/' ? '404.html' : `.${route.path}index.html`;
  await mkdir(dirname(path),{recursive:true});
  const html = renderPage(route).replace(/(href|src)="\/(?!\/|src\/)/g,`$1="${base}/`);
  await writeFile(path,html);
}
await mkdir('public',{recursive:true});
const origin = (process.env.SITE_URL || site.url).replace(/\/$/,'');
// SITE_URL may include the repository subpath for GitHub Pages.
if(process.env.SITE_URL) {
  for(const route of routes) {
    const path = route.path==='/404/' ? '404.html' : `.${route.path}index.html`;
    const html = renderPage(route).replaceAll(site.url,origin).replace(/(href|src)="\/(?!\/|src\/)/g,`$1="${base}/`);
    await writeFile(path,html);
  }
}
await writeFile('public/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.filter(r=>!r.noindex).map(r=>`<url><loc>${origin}${r.path}</loc></url>`).join('')}</urlset>\n`);
console.log(`Generated ${routes.length} static pages.`);
