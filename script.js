{
// ===== Данные =====
const FLOWERS = {
  redRose:   {name:'Роза красная',   price:900,  c:'#c8283a', t:'rose'},
  powderRose:{name:'Роза пудровая',  price:950,  c:'#f2b4ac', t:'rose'},
  whiteRose: {name:'Роза белая',     price:900,  c:'#f7f1ea', t:'rose'},
  peony:     {name:'Пион',           price:2500, c:'#f28ba6', t:'peony'},
  coral:     {name:'Пион коралловый',price:2700, c:'#f2775e', t:'peony'},
  tulip:     {name:'Тюльпан',        price:600,  c:'#f0614f', t:'tulip'},
  yellowTul: {name:'Тюльпан жёлтый', price:600,  c:'#f5c443', t:'tulip'},
  daisy:     {name:'Ромашка',        price:400,  c:'#ffffff', t:'daisy'},
  eustoma:   {name:'Эустома',        price:800,  c:'#bf9be3', t:'peony'},
  lavender:  {name:'Лаванда',        price:500,  c:'#9b86d6', t:'daisy'}
};
const BUILDER_FLOWERS = ['redRose','powderRose','whiteRose','peony','tulip','daisy','eustoma'];
const WRAPS = {
  kraft: {name:'Крафт',              price:0,    c:'#c9a27a'},
  pink:  {name:'Пудровая бумага',    price:1500, c:'#f0c7bd'},
  black: {name:'Чёрная матовая',     price:1500, c:'#2b2b2b'},
  box:   {name:'Шляпная коробка',    price:5000, c:'#23453a', box:true}
};
const CATS = ['Все','Букеты','Розы','Пионы','Тюльпаны','В коробке'];
const PRODUCTS = [
  {id:1, name:'Утро в Алматы',        cat:'Букеты',    price:18900, pop:10, tag:'Хит',   mix:['powderRose','daisy','whiteRose'], n:11, wrap:'kraft', desc:'Пудровые и белые розы, ромашки, эвкалипт'},
  {id:2, name:'101 красная роза',     cat:'Розы',      price:89000, pop:8,  tag:'',      mix:['redRose'], n:15, wrap:'black', desc:'Классика для большого повода, 60 см'},
  {id:3, name:'Пионовое облако',      cat:'Пионы',     price:34500, pop:9,  tag:'Сезон', mix:['peony'], n:9, wrap:'pink', desc:'11 розовых пионов в пудровой бумаге'},
  {id:4, name:'Тюльпаны микс',        cat:'Тюльпаны',  price:12900, pop:7,  tag:'',      mix:['tulip','yellowTul'], n:13, wrap:'kraft', desc:'21 тюльпан: красные и жёлтые'},
  {id:5, name:'Нежность в коробке',   cat:'В коробке', price:27500, pop:9,  tag:'Хит',   mix:['powderRose','eustoma'], n:11, wrap:'box', desc:'Розы и эустома в шляпной коробке'},
  {id:6, name:'Белая классика',       cat:'Розы',      price:21000, pop:6,  tag:'',      mix:['whiteRose'], n:13, wrap:'kraft', desc:'25 белых роз, лента из атласа'},
  {id:7, name:'Полевой',              cat:'Букеты',    price:9900,  pop:7,  tag:'',      mix:['daisy','lavender'], n:13, wrap:'kraft', desc:'Ромашки, лаванда и зелень'},
  {id:8, name:'Коралловый закат',     cat:'Пионы',     price:24900, pop:8,  tag:'',      mix:['coral','tulip','powderRose'], n:11, wrap:'pink', desc:'Коралловые пионы, тюльпаны, розы'},
  {id:9, name:'Мини для мамы',        cat:'Букеты',    price:7500,  pop:6,  tag:'',      mix:['powderRose','daisy'], n:7, wrap:'pink', desc:'Маленький букет на каждый день'},
  {id:10,name:'Красные розы в коробке',cat:'В коробке',price:32000, pop:7,  tag:'',      mix:['redRose'], n:13, wrap:'box', desc:'25 красных роз в зелёной коробке'},
  {id:11,name:'Лавандовый вечер',     cat:'Букеты',    price:19500, pop:5,  tag:'Новинка',mix:['eustoma','whiteRose','lavender'], n:11, wrap:'black', desc:'Эустома, белые розы, лаванда'},
  {id:12,name:'25 пудровых роз',      cat:'Розы',      price:23750, pop:9,  tag:'',      mix:['powderRose'], n:13, wrap:'kraft', desc:'Самый популярный оттенок сезона'}
];
const ZONES = [
  {id:'z1', name:'Медеуский, Алмалинский', time:'60–90 мин', fee:1500, free:true},
  {id:'z2', name:'Бостандыкский, Ауэзовский, Жетысуский', time:'до 90 мин', fee:1500, free:true},
  {id:'z3', name:'Наурызбайский, Алатауский, Турксибский', time:'до 2 часов', fee:2500, free:false},
  {id:'z4', name:'Пригород (до 15 км)', time:'по договорённости', fee:4000, free:false},
  {id:'z0', name:'Самовывоз из мастерской', time:'через 40 мин', fee:0, free:true}
];
const FREE_FROM = 25000;

// ===== Помощники =====
const $ = s => document.querySelector(s);
const tg = n => n.toLocaleString('ru-RU').replace(/ /g,' ') + ' ₸';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shade = (hex, k) => { const n = parseInt(hex.slice(1),16); const f = v => Math.max(0,Math.min(255,Math.round(v*k))); return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`; };

// ===== Рисуем букет (SVG) =====
function flower(x, y, r, f) {
  const c = f.c, d = shade(c, .78), l = shade(c, 1.12);
  if (f.t === 'daisy') {
    let p = '';
    for (let i = 0; i < 12; i++) p += `<ellipse cx="${x}" cy="${y - r*.55}" rx="${r*.18}" ry="${r*.48}" fill="${c}" stroke="${shade(c,.85)}" stroke-width=".6" transform="rotate(${i*30} ${x} ${y})"/>`;
    return p + `<circle cx="${x}" cy="${y}" r="${r*.3}" fill="${f.c === '#ffffff' ? '#f3b928' : shade(c,.6)}"/>`;
  }
  if (f.t === 'tulip') {
    return `<path d="M${x-r*.6} ${y-r*.2} Q${x-r*.7} ${y+r*.75} ${x} ${y+r*.75} Q${x+r*.7} ${y+r*.75} ${x+r*.6} ${y-r*.2} L${x+r*.3} ${y-r*.75} L${x} ${y-r*.3} L${x-r*.3} ${y-r*.75}Z" fill="${c}"/>
      <path d="M${x-r*.2} ${y-r*.35} Q${x} ${y+r*.7} ${x+r*.2} ${y-r*.35}" fill="${d}" opacity=".5"/>`;
  }
  if (f.t === 'peony') {
    let p = '';
    for (let i = 0; i < 9; i++) { const a = i*40*Math.PI/180; p += `<circle cx="${x+Math.cos(a)*r*.48}" cy="${y+Math.sin(a)*r*.48}" r="${r*.5}" fill="${i%2?c:d}"/>`; }
    for (let i = 0; i < 6; i++) { const a = (i*60+20)*Math.PI/180; p += `<circle cx="${x+Math.cos(a)*r*.25}" cy="${y+Math.sin(a)*r*.25}" r="${r*.33}" fill="${l}"/>`; }
    return p + `<circle cx="${x}" cy="${y}" r="${r*.2}" fill="${d}"/>`;
  }
  // роза
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/>
    <circle cx="${x}" cy="${y}" r="${r*.82}" fill="${c}"/>
    <path d="M${x-r*.6} ${y} A${r*.6} ${r*.6} 0 0 1 ${x+r*.55} ${y-r*.2}" fill="none" stroke="${d}" stroke-width="${r*.09}" stroke-linecap="round"/>
    <path d="M${x+r*.4} ${y+r*.3} A${r*.4} ${r*.4} 0 0 1 ${x-r*.35} ${y-r*.1}" fill="none" stroke="${d}" stroke-width="${r*.09}" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="${r*.18}" fill="${d}"/>`;
}

function bouquet({mix, n = 11, wrap = 'kraft', seed = 1, bg = ''}) {
  const R = rng(seed * 9973 + n), W = WRAPS[wrap] || WRAPS.kraft, fl = mix.map(k => FLOWERS[k]).filter(Boolean);
  const k = Math.max(3, Math.min(n, 15));
  const cy = W.box ? 92 : 78, spread = W.box ? 58 : 52 + Math.min(k, 13);
  const pts = [];
  for (let i = 0; i < k; i++) {
    const t = Math.sqrt((i + .5) / k), a = i * 2.39996;
    pts.push({x: 100 + Math.cos(a) * t * spread, y: cy + Math.sin(a) * t * spread * (W.box ? .42 : .7) - (1-t) * 6, r: 15 + R() * 6 - k * .25, f: fl[i % fl.length]});
  }
  pts.sort((a, b) => a.y - b.y);
  let leaves = '';
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + i * Math.PI / 8, x = 100 + Math.cos(a) * (spread + 6), y = cy + Math.sin(a) * (spread * .6) + 6;
    leaves += `<ellipse cx="${x}" cy="${y}" rx="7" ry="17" fill="${i%2?'#5f8f6e':'#7fae86'}" transform="rotate(${a*180/Math.PI+90} ${x} ${y})"/>`;
  }
  const back = bg ? `<circle cx="100" cy="100" r="96" fill="${bg}"/>` : '';
  const shadow = `<ellipse cx="100" cy="${W.box ? 200 : 204}" rx="${W.box ? 72 : 30}" ry="6" fill="rgb(0 0 0/.18)"/>`;
  if (W.box) {
    return `<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg">${back}${shadow}
      <path d="M28 100 L36 196 Q100 212 164 196 L172 100Z" fill="${W.c}"/>
      <path d="M28 100 L36 196 Q60 202 80 204 L74 104Z" fill="#fff" opacity=".08"/>
      ${leaves}${pts.map(p => flower(p.x, p.y, p.r, p.f)).join('')}
      <path d="M28 100 Q100 118 172 100 L172 112 Q100 130 28 112Z" fill="${shade(W.c,1.25)}"/>
      <rect x="70" y="150" width="60" height="18" rx="3" fill="#f3e6d8"/><text x="100" y="163" font-size="10" text-anchor="middle" font-family="Georgia,serif" fill="${W.c}">Lumera</text></svg>`;
  }
  return `<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg">${back}${shadow}
    <path d="M40 92 L160 92 L112 202 L88 202Z" fill="${shade(W.c,.82)}"/>
    ${pts.map(p => `<path d="M${p.x} ${p.y} L100 190" stroke="#5a7d5a" stroke-width="2"/>`).join('')}
    ${leaves}${pts.map(p => flower(p.x, p.y, p.r, p.f)).join('')}
    <path d="M26 108 Q100 150 174 108 L106 206 L94 206Z" fill="${W.c}"/>
    <path d="M26 108 Q60 128 86 136 L94 206Z" fill="#fff" opacity=".14"/>
    <path d="M88 176 Q100 184 112 176 L114 186 Q100 192 86 186Z" fill="#e0573f"/>
    <path d="M100 182 L88 200 M100 182 L113 199" stroke="#e0573f" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// ===== Первый экран =====
$('#heroPic').innerHTML = bouquet({mix:['peony','powderRose','whiteRose','coral','daisy'], n:15, wrap:'kraft', seed:7, bg:'#2b5446'});

// ===== Каталог =====
let cat = 'Все', query = '', sort = 'pop';
$('#chips').innerHTML = CATS.map(c => `<button class="chip" role="tab" data-cat="${c}" aria-selected="${c === cat}">${c}</button>`).join('');
function renderGrid() {
  const q = query.trim().toLowerCase();
  let list = PRODUCTS.filter(p => (cat === 'Все' || p.cat === cat) &&
    (!q || (p.name + ' ' + p.desc + ' ' + p.mix.map(m => FLOWERS[m].name).join(' ')).toLowerCase().includes(q)));
  list.sort((a, b) => sort === 'cheap' ? a.price - b.price : sort === 'exp' ? b.price - a.price : b.pop - a.pop);
  $('#grid').innerHTML = list.map(p => `
    <article class="card">
      <div class="c-pic">${bouquet({...p, seed:p.id})}${p.tag ? `<span class="tag">${p.tag}</span>` : ''}</div>
      <div class="c-body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="c-foot"><span class="price">${tg(p.price)}</span>
          <button class="btn sm" data-add="${p.id}">В корзину</button></div>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
}
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  cat = b.dataset.cat;
  document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-selected', c.dataset.cat === cat));
  renderGrid();
});
$('#search').addEventListener('input', e => { query = e.target.value; renderGrid(); });
$('#sort').addEventListener('change', e => { sort = e.target.value; renderGrid(); });
$('#grid').addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const p = PRODUCTS.find(x => x.id == b.dataset.add);
  addToCart({key:'p' + p.id, name:p.name, price:p.price, pic:{mix:p.mix, n:p.n, wrap:p.wrap, seed:p.id}});
});

// ===== Конструктор =====
$('#bFlowers').innerHTML = BUILDER_FLOWERS.map((k, i) => `<label class="opt"><input type="checkbox" name="fl" value="${k}" ${i === 1 || i === 3 ? 'checked' : ''}><i style="background:${FLOWERS[k].c}"></i>${FLOWERS[k].name} <small>${tg(FLOWERS[k].price)}</small></label>`).join('');
$('#bWraps').innerHTML = Object.entries(WRAPS).map(([k, w], i) => `<label class="opt"><input type="radio" name="wr" value="${k}" ${i === 0 ? 'checked' : ''}><i style="background:${w.c}"></i>${w.name} <small>${w.price ? '+' + tg(w.price) : 'бесплатно'}</small></label>`).join('');
function builderState() {
  let mix = [...document.querySelectorAll('[name=fl]:checked')].map(i => i.value);
  if (!mix.length) mix = ['powderRose'];
  const n = +$('#bCount').value, wrap = document.querySelector('[name=wr]:checked').value;
  const per = mix.reduce((s, k) => s + FLOWERS[k].price, 0) / mix.length;
  const price = Math.round(n * per / 100) * 100 + WRAPS[wrap].price + ($('#bNote').value.trim() ? 500 : 0);
  return {mix, n, wrap, price};
}
function renderBuilder() {
  const s = builderState();
  $('#bCountOut').textContent = s.n;
  $('#bPrice').textContent = tg(s.price);
  $('#bPic').innerHTML = bouquet({...s, seed:3});
}
$('#bForm').addEventListener('input', renderBuilder);
$('#bForm').addEventListener('submit', e => {
  e.preventDefault();
  const s = builderState(), note = $('#bNote').value.trim();
  addToCart({key:'c' + Date.now(), name:`Свой букет, ${s.n} шт.`, price:s.price,
    sub:s.mix.map(k => FLOWERS[k].name).join(', ') + ' · ' + WRAPS[s.wrap].name + (note ? ' · открытка' : ''),
    pic:{mix:s.mix, n:s.n, wrap:s.wrap, seed:3}});
});

// ===== Доставка =====
$('#zones').innerHTML = ZONES.map(z => `<tr><td>${z.name}</td><td>${z.time}</td><td>${z.fee ? tg(z.fee) + (z.free ? ' · от ' + tg(FREE_FROM) + ' бесплатно' : '') : 'бесплатно'}</td></tr>`).join('');

// ===== Корзина =====
let cart = [];
try { cart = JSON.parse(localStorage.getItem('lumera-cart')) || []; } catch (_) { cart = []; }
const save = () => { try { localStorage.setItem('lumera-cart', JSON.stringify(cart)); } catch (_) {} };
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200); }
function addToCart(item) {
  const ex = cart.find(i => i.key === item.key);
  ex ? ex.qty++ : cart.push({...item, qty:1});
  save(); renderCart(); toast('Добавлено: ' + item.name);
}
let zone = 'z1', done = false;
function totals() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0), z = ZONES.find(x => x.id === zone);
  const fee = z.free && sub >= FREE_FROM ? 0 : z.fee;
  return {sub, fee, all:sub + fee};
}
function renderCart() {
  $('#cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
  const body = $('#cartBody');
  if (done) {
    body.innerHTML = `<div class="done">${bouquet({mix:['peony','powderRose'], n:7, wrap:'pink', seed:5})}
      <h3>Спасибо! Заявка принята</h3><p>Это учебный сайт — заказ никуда не отправлен. В настоящем магазине менеджер перезвонил бы в течение 10 минут.</p>
      <button class="btn" id="again">Вернуться в каталог</button></div>`;
    return;
  }
  if (!cart.length) {
    body.innerHTML = `<p>Корзина пока пустая.</p><a class="btn" href="#catalog" data-close>Перейти в каталог</a>`;
    return;
  }
  const t = totals(), today = new Date().toISOString().slice(0, 10);
  body.innerHTML = cart.map((i, n) => `
    <div class="item"><div class="c-pic">${bouquet(i.pic)}</div>
      <div><h4>${esc(i.name)}</h4>${i.sub ? `<small>${esc(i.sub)}</small>` : ''}<small>${tg(i.price)}</small></div>
      <div class="qty"><button data-q="${n}" data-d="-1" aria-label="Меньше">−</button><b>${i.qty}</b><button data-q="${n}" data-d="1" aria-label="Больше">+</button></div>
    </div>`).join('') + `
    <form class="order" id="order">
      <label>Куда доставить
        <select id="zone">${ZONES.map(z => `<option value="${z.id}" ${z.id === zone ? 'selected' : ''}>${z.name}</option>`).join('')}</select></label>
      <div class="sum">
        <div><span>Букеты</span><span>${tg(t.sub)}</span></div>
        <div><span>Доставка</span><span>${t.fee ? tg(t.fee) : 'бесплатно'}</span></div>
        ${t.fee && ZONES.find(z => z.id === zone).free ? `<small>До бесплатной доставки: ${tg(FREE_FROM - t.sub)}</small>` : ''}
        <div class="big"><span>Итого</span><span>${tg(t.all)}</span></div>
      </div>
      <label>Ваше имя <input required id="oName" autocomplete="name"></label>
      <label>Телефон <input required id="oPhone" type="tel" placeholder="+7 7__ ___ __ __" autocomplete="tel"></label>
      ${zone !== 'z0' ? `<label>Адрес получателя <input required id="oAddr" placeholder="Улица, дом, квартира"></label>` : ''}
      <div class="row2">
        <label>Дата <input required type="date" id="oDate" min="${today}" value="${today}"></label>
        <label>Время <select id="oTime"><option>8:00–11:00</option><option>11:00–14:00</option><option selected>14:00–18:00</option><option>18:00–22:00</option></select></label>
      </div>
      <button class="btn" type="submit">Оформить заказ</button>
    </form>`;
}
$('#cartBody').addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) { const i = cart[q.dataset.q]; i.qty += +q.dataset.d; if (i.qty < 1) cart.splice(q.dataset.q, 1); save(); renderCart(); return; }
  if (e.target.closest('[data-close]')) closeCart();
  if (e.target.id === 'again') { done = false; closeCart(); renderCart(); location.hash = 'catalog'; }
});
$('#cartBody').addEventListener('change', e => { if (e.target.id === 'zone') { zone = e.target.value; renderCart(); } });
$('#cartBody').addEventListener('submit', e => {
  e.preventDefault();
  cart = []; save(); done = true; renderCart();
});
const drawer = $('#drawer'), shadeEl = $('#shade');
function openCart() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); shadeEl.hidden = false; $('#cartClose').focus(); }
function closeCart() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); shadeEl.hidden = true; }
$('#cartOpen').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
shadeEl.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

renderGrid(); renderBuilder(); renderCart();
}
