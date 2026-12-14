import { site } from './data/config.js';
import { initializeIntegrations } from './integrations.js';

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menu.hidden = false;
document.documentElement.classList.add('js');
function closeMenu() { menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Открыть меню'); nav.classList.remove('open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню'); nav.classList.toggle('open',open); });
document.addEventListener('keydown', event => { if(event.key==='Escape' && nav.classList.contains('open')) {closeMenu();menu.focus();} });
document.addEventListener('click', event => { if(!event.target.closest('.site-header')) closeMenu(); });
nav.addEventListener('click', event => {if(event.target.closest('a')) closeMenu();});
matchMedia('(min-width: 761px)').addEventListener('change',closeMenu);
const controls = document.querySelector('.catalog-controls');
if(controls) {
  controls.hidden = false;
  controls.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    controls.querySelectorAll('[data-filter]').forEach(el => el.setAttribute('aria-pressed',String(el===button)));
    let count=0;
    document.querySelectorAll('[data-category]').forEach(card=>{card.hidden = button.dataset.filter!=='all' && card.dataset.category!==button.dataset.filter;if(!card.hidden) count++;});
    document.querySelector('#game-count').textContent = `${count} ${count===1?'проект':count<5?'проекта':'проектов'}`;
  }));
}
document.querySelector('#fullscreen')?.addEventListener('click',async()=>{try {await document.querySelector('.play-shell iframe').requestFullscreen();} catch {document.querySelector('#fullscreen-status').textContent='Браузер не поддерживает полноэкранный режим.';}});
initializeIntegrations(site);
