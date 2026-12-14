import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import assert from 'node:assert/strict';
import { routes } from '../src/render.js';
export async function auditDist() {
  const htmlPaths = new Set(routes.map(r => r.path === '/404/' ? '404.html' : `${r.path.slice(1)}index.html`));
  const files = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = join(dir, entry.name);
      if(entry.isDirectory()) await walk(file);
      else { assert.ok(entry.isFile(), `Unsupported file: ${file}`); files.push(file); }
    }
  }
  await walk('dist');
  let bytes = 0;
  for (const file of files) {
    const name = relative('dist',file).replaceAll('\\','/');
    const ext = extname(name);
    assert.ok(htmlPaths.has(name) || ['robots.txt','sitemap.xml','_headers'].includes(name) || /^assets\/[\w./-]+\.(css|js|svg|png|webp)$/.test(name), `Unexpected public file: ${name}`);
    assert.ok(!/draft|legal\/|docs\/|README|\.map$|floor\.svg/i.test(name), `Private or obsolete artifact: ${name}`);
    bytes += (await stat(file)).size;
    if (['.html','.js','.css','.txt','.xml','.svg'].includes(ext)) {
      const text = await readFile(file,'utf8');
      assert.ok(!/127\.0\.0\.1|localhost|[CD]:[\\/]|PRIVACY-POLICY-DRAFT|OPERATOR_NAME|SDK_PROCESSING_DETAILS|EFFECTIVE_DATE|полное имя\/наименование оператора|правовое основание для каждой цели/i.test(text), `Private content in ${name}`);
      if (ext === '.html') {
        assert.ok(!/Codex|промпт|искусственн|инструмент(?:ы|ов|ами)? разработки|отправлена на модерацию/i.test(text), `Outdated/internal copy in ${name}`);
        if (!name.startsWith('credits/')) assert.ok(!/Meshy|нейросет/i.test(text), `Tool mention outside attribution: ${name}`);
      }
    }
  }
  for(const path of htmlPaths) assert.ok(files.some(f=>relative('dist',f).replaceAll('\\','/')===path),`Missing page ${path}`);
  const sitemap = await readFile('dist/sitemap.xml','utf8');
  assert.ok(!sitemap.includes('/privacy/floor-survivors'));
  assert.ok(!sitemap.includes('/en/privacy/floor-survivors'));
  assert.ok(!htmlPaths.has('privacy/floor-survivors/index.html'));
  assert.ok(!htmlPaths.has('en/privacy/floor-survivors/index.html'));
  assert.ok(!sitemap.includes('/play/'));
  console.log(`Public audit passed: ${files.length} files, ${(bytes/1024/1024).toFixed(2)} MiB; no drafts or internal documents.`);
  return { files: files.length, bytes };
}
await auditDist();
