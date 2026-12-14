export function floorSections(game) {
  if (!game.arenas) return '';
  return `<section class="section compact"><div class="section-heading"><div><div class="eyebrow accent">Пять разных миров</div><h2>Одна цель — удержаться</h2></div></div>
  <p class="gallery-intro">Настоящие кадры веб-версии игры. Выберите изображение, чтобы рассмотреть арену целиком. Внешний вид может измениться к выпуску.</p>
  <div class="arena-gallery">${game.arenas.map((arena,i)=>`<figure><a href="${arena.image}" aria-label="Открыть скриншот: ${arena.name}"><img src="${arena.image}" srcset="${arena.image.replace('.webp','-720.webp')} 720w, ${arena.image} 1440w" sizes="(max-width: 760px) calc(100vw - 36px), 580px" width="1440" height="900" alt="Floor Survivors — ${arena.name}, настоящее игровое поле и персонаж" loading="lazy" decoding="async"></a><figcaption><span class="eyebrow accent">0${i+1} / АРЕНА</span><h3>${arena.name}</h3><p>${arena.text}</p></figcaption></figure>`).join('')}</div>
  <p class="art-note">Скриншоты работающей веб-версии. <a href="/credits/floor-survivors/">Лицензионные уведомления</a></p></section>
  <section class="platforms-detail"><div><div class="eyebrow accent">Играйте по-своему</div><h2>Android и веб-версия</h2></div><div><p>Floor Survivors готовится к публикации в RuStore для Android. На компьютере можно управлять персонажем с клавиатуры, на сенсорном экране — движением пальца.</p><p>Подтверждённые ссылки на площадки появятся здесь после публикации. Дата выхода пока не объявлена.</p><a class="text-link" href="/contacts/">Вопрос об игре? Напишите нам ↗</a></div></section>`;
}

export function mobileGallery(game) {
 if (!['floor-survivors','anomaly-factory'].includes(game.slug)) return '';
 const floor=game.slug==='floor-survivors';
 const frames=floor ? [['mobile','Неоновая арена'],['mobile-lava','Лавовая кузница']] : [['factory','Производственная цепочка'],['reaction','Реакции машин'],['campaign','Карта кампании']];
 return `<section class="section compact"><div class="eyebrow accent">Внутри игры</div><h2>Настоящие игровые кадры</h2><p>Материалы подготовленной версии для RuStore. Изображения сохранены целиком, без дорисовки.</p><div class="phone-gallery">${frames.map(([file,label])=>`<figure><a href="/assets/${game.slug}/${file}.webp"><img src="/assets/${game.slug}/${file}.webp" alt="${game.title} — ${label}" width="540" height="960" loading="lazy"></a><figcaption>${label}</figcaption></figure>`).join('')}</div></section>`;
}
