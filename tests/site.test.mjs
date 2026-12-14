import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {games} from '../src/data/games.js';
import {routes} from '../src/render.js';

test('every game produces detail and play routes; configured assets and builds exist',()=>{
 assert.equal(new Set(games.map(g=>g.slug)).size,games.length);
 for(const game of games){
  assert.match(game.slug,/^[a-z0-9-]+$/);
  assert.ok(routes.some(r=>r.path===`/games/${game.slug}/`));
  assert.ok(routes.some(r=>r.path===`/play/${game.slug}/`));
  assert.ok(existsSync(`public${game.image}`));
  if(game.embedPath) assert.ok(existsSync(`public${game.embedPath}`));
  for(const field of ['playUrl','androidUrl','yandexUrl'])if(game[field])assert.match(game[field],/^https:\/\//);
 }
});
test('production pages, sitemap, and disabled integrations',()=>{
 const sitemap=readFileSync('dist/sitemap.xml','utf8');
 for(const route of routes){
  const file=route.path==='/404/'?'dist/404.html':`dist${route.path}index.html`;
  assert.ok(existsSync(file),file);
  const html=readFileSync(file,'utf8');
  assert.ok(!html.includes('data-ad-slot='));
  assert.ok(!html.includes('href="#"'));
  if(!route.noindex)assert.ok(sitemap.includes(`${route.path}</loc>`));
 }
});
