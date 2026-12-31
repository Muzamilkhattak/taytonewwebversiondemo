{
  const T = window.TAYTO, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ease = t => t * t * (3 - 2 * t), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const rs = n => 'Rs. ' + n;
  document.documentElement.classList.add('js');

  /* ---------- lookup ---------- */
  const all = {};
  T.sections.forEach(s => s.items.forEach(i => all[i.id] = { ...i, s: s.id, sn: s.name }));
  T.drinks.forEach(g => g.items.forEach(i => all[i.id] = { ...i, s: 'drinks', sn: g.name }));
  T.deals.forEach(i => all[i.id] = { ...i, s: 'deals', sn: 'Deals' });
  const src = i => `img/${i.img || i.id}.webp`;
  /* a cart key is "id" or "id:2" for a double smash */
  const parse = k => { const [id, dbl] = k.split(':'), i = all[id]; return i && { ...i, k, price: dbl ? i.p2 : i.p, label: i.p2 ? `${i.n}, ${dbl ? 'double' : 'single'}` : i.n }; };

/* ---------- state, remembered in this browser ---------- */
let cart = {}, notes = {}, mode = 'd', place = 0;
try { const v = JSON.parse(localStorage.getItem('tayto') || '{}'); if (v.cart) for (const k in v.cart) if (parse(k)) cart[k] = v.cart[k]; if (v.notes && typeof v.notes === 'object') notes = v.notes; mode = v.mode === 'p' ? 'p' : 'd'; place = v.place | 0; } catch {}
const keep = () => { try { localStorage.setItem('tayto', JSON.stringify({ cart, notes, mode, place })); } catch {} };
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const sum = () => Object.entries(cart).reduce((a, [k, q]) => a + parse(k).price * q, 0);

/* ---------- add button / stepper ---------- */
const buyIn = k => { const q = cart[k] || 0, n = parse(k).label; return q ? `<button data-dec="${k}" aria-label="Remove one ${n}">−</button><span>${q}</span><button data-inc="${k}" aria-label="Add one more ${n}">+</button>` : `<button data-inc="${k}" aria-label="Add ${n} to cart">Add</button>`; };
const buy = k => `<div class="buy ${cart[k] ? 'q' : ''}" data-k="${k}">${buyIn(k)}</div>`;
function sync(k) {
  $$(`.buy[data-k="${k}"]`).forEach(b => { const had = b.contains(document.activeElement); b.className = 'buy ' + (cart[k] ? 'q' : ''); b.innerHTML = buyIn(k); if (had) b.lastElementChild.focus({ preventScroll: true }); });
  const n = count(); $('#cnt').textContent = n; $('#bCart').classList.toggle('has', n > 0);
  $('#barN').textContent = `View order (${n})`; $('#barT').textContent = rs(sum()); $('#bar').classList.toggle('up', n > 0);
  keep(); drawCart();
}
function showAdded(k) {
  const i = parse(k), note = notes[k];
  $('#addedB').innerHTML = `<div class="ad-body">
    <div class="ad-top"><img class="${i.photo ? 'pf' : ''}" src="${src(i)}" alt=""><div><h3>Added to your cart!</h3><p><strong>${i.label}</strong> (${rs(i.price)})${note ? `<br><small>Note: ${esc(note)}</small>` : ''}</p></div></div>
    <div class="ad-btns">
      <button class="btn" id="adGo">Proceed to cart (${count()})</button>
      <button class="txt" data-x>Continue browsing</button>
    </div>
  </div>`;
  $('#adGo').onclick = () => { $('#added').close(); show('#cart'); };
  if ($('#item').open) $('#item').close();
  show('#added');
}
function change(k, d, from, note) {
  cart[k] = (cart[k] || 0) + d;
  if (note) notes[k] = note;
  if (cart[k] < 1) { delete cart[k]; delete notes[k]; }
  $('#say').textContent = `${parse(k).label}: ${cart[k] || 0} in your order`;
  if (d > 0 && from) fly(parse(k), from);
  sync(k);
  if (d > 0 && from && !$('#cart').open) showAdded(k);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fly(i, from) {
  if (calm || $('dialog[open]')) return;
  const a = from.getBoundingClientRect(), b = $('#bCart').getBoundingClientRect(), m = new Image();
  m.src = src(i); m.className = 'fly'; m.alt = ''; if (i.photo) { m.style.objectFit = 'cover'; m.style.borderRadius = '50%'; } document.body.append(m);
  const x0 = a.left + a.width / 2 - 42, y0 = a.top - 40, x1 = b.left - 20, y1 = b.top - 20;
  m.animate([{ transform: `translate(${x0}px,${y0}px) scale(1.2)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 60}px) scale(1) rotate(180deg)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(.25) rotate(360deg)` }], { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)' })
    .onfinish = () => { m.remove(); const c = $('#bCart'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); };
}

/* ---------- menu sections ---------- */
const card = (i, x) => `<article class="card ${i.big ? 'big' : ''}" data-item="${i.id}" style="--dl:${(x % 4) * .08}s"><button class="pan ${i.photo ? 'ph' : ''}" data-item="${i.id}" aria-label="See ${i.n}"><img loading="lazy" src="${src(i)}" alt="">${i.tag ? `<span class="tag">${i.tag}</span>` : ''}</button><h3>${i.n}</h3>${i.d ? `<p>${i.d}</p>` : ''}<div class="row"><strong>${rs(i.p)}</strong>${buy(i.id)}</div></article>`;
const smash = T.sections.find(s => s.id === 'smash');
$('#secs').innerHTML = T.sections.map(s => s.id === 'smash' ? `
<section id="smash" data-spy="smash"><h2 class="ttl"><span><i>${s.name}</i></span></h2>
  <div class="smash-wrap">
    <div id="smashCard" role="tabpanel" aria-live="polite"></div>
    <div class="stabs" role="tablist" aria-label="Beef smash burgers" id="stabs">${s.items.map((i, n) => `<button class="stab" role="tab" data-idx="${n}" aria-selected="${n === 0}" tabindex="${n === 0 ? 0 : -1}"><span>${i.n}</span><small>${rs(i.p)}</small></button>`).join('')}</div>
  </div></section>` : `<section class="sec" id="${s.id}" data-spy="${s.id}"><h2 class="ttl"><span><i>${s.name}</i></span></h2><div class="grid">${s.items.map(card).join('')}</div></section>`).join('');
  $('#drinks').dataset.spy = 'drinks';

  const short = { smash: 'Beef smash', soups: 'Soups, salads', kids: 'Kids', grill: 'Steak and grill' };
  const tabs = [...T.sections, { id: 'drinks', name: 'Drinks' }];
  $('#tabs').innerHTML = tabs.map(s => `<a href="#${s.id}">${short[s.id] || s.name}</a>`).join('') + '<svg class="swi" viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 18C60 2 130 2 196 14"/></svg>';
  $('#fmenu').innerHTML = tabs.map(s => `<li><a href="#${s.id}">${s.name}</a></li>`).join('');
  $('#floc').innerHTML = T.branches.map(b => `<li><a href="#branches">${b.n}</a></li>`).join('');
  let cur = '';
  function spy(id) {
    if (id === cur) return; cur = id;
    const row = $('#tabs'), a = $(`#tabs a[href="#${id}"]`), sw = row.querySelector('.swi');
    row.querySelectorAll('a').forEach(e => { e.classList.toggle('on', e === a); e === a ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'); });
    if (!a) return; sw.style.width = a.offsetWidth - 28 + 'px'; sw.style.transform = `translateX(${a.offsetLeft + 14}px)`;
    row.scrollTo({ left: a.offsetLeft - row.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
  }

/* ---------- popular: endless auto-slide. Three copies of the row; we always rest in the middle one ---------- */
const pr = $('#prail'), PN = T.popular.length;
pr.innerHTML = [1, 0, 1].map(copy => T.popular.map(id => { const i = all[id]; return `<article class="pc" data-item="${id}" ${copy ? 'aria-hidden="true"' : ''}><button class="pw" data-item="${id}" ${copy ? 'tabindex="-1"' : ''} aria-label="See ${i.n}"><img src="${src(i)}" alt="" draggable="false"><span class="tag">${i.tag}</span></button><h3>${i.n}</h3><p>${i.d}</p><div class="row"><strong>${rs(i.p)}</strong>${buy(id)}</div></article>`; }).join('')).join('');
const noTab = () => pr.querySelectorAll('[aria-hidden] .buy button').forEach(b => b.tabIndex = -1); noTab();
const pW = () => pr.children[1].offsetLeft - pr.children[0].offsetLeft, pSet = () => pW() * PN;
const pWrap = () => { const s = pSet(); if (pr.scrollLeft < s - 4) pr.scrollLeft += s; else if (pr.scrollLeft >= s * 2 - 4) pr.scrollLeft -= s; };
let pd = null, pMoved = false, pHold = 0, pTouch = false, pIdle = 0, pOn = false, pPlay = !calm;
const pWait = () => pHold = performance.now() + 2600;
const pGo = d => { pWrap(); pr.scrollTo({ left: (Math.round(pr.scrollLeft / pW()) + d) * pW(), behavior: calm ? 'auto' : 'smooth' }); };
pr.addEventListener('scroll', () => { clearTimeout(pIdle); pIdle = setTimeout(() => { if (!pd && !pTouch) pWrap(); }, 140); }, { passive: true });
const pHome = () => pr.scrollTo({ left: pSet(), behavior: 'instant' });
let pw0 = 0; new ResizeObserver(() => { if (pr.clientWidth && pr.clientWidth !== pw0) { pw0 = pr.clientWidth; pHome(); } }).observe(pr);
$('#pPrev').onclick = () => { pWait(); pGo(-1); }; $('#pNext').onclick = () => { pWait(); pGo(1); };
$('#pPlay').onclick = e => { pPlay = !pPlay; pHold = 0; pIcon(); };
const pIcon = () => { $('#pPlay').setAttribute('aria-label', pPlay ? 'Stop auto-slide' : 'Start auto-slide'); $('#pPlay path').setAttribute('d', pPlay ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'); }; pIcon();
pr.addEventListener('touchstart', () => pTouch = true, { passive: true });
['touchend', 'touchcancel'].forEach(t => pr.addEventListener(t, () => { pTouch = false; pWait(); }, { passive: true }));
pr.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pWait(); }, { passive: true });
pr.addEventListener('click', e => { pWait(); if (e.target.closest('.buy')) setTimeout(noTab); });
pr.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && e.target === pr) { e.preventDefault(); pWait(); pGo(d); } });
new IntersectionObserver(es => pOn = es[es.length - 1].isIntersecting, { threshold: .2 }).observe(pr);
setInterval(() => { if (pPlay && pOn && !pd && !pTouch && performance.now() > pHold && !document.hidden && !$('dialog[open]') && !pr.querySelector(':focus-visible')) pGo(1); }, 2400);
/* mouse drag; touch uses the browser's own scrolling */
pr.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button && !e.target.closest('.buy')) { pWrap(); pd = { x: e.clientX, l: pr.scrollLeft }; pMoved = false; } });
addEventListener('pointermove', e => { if (!pd) return; const dx = e.clientX - pd.x; if (!pMoved && Math.abs(dx) < 6) return; pMoved = true; pr.classList.add('drag'); pr.scrollLeft = pd.l - dx; });
addEventListener('pointerup', e => { if (!pd) return; const dx = e.clientX - pd.x, l = pd.l; pd = null; pWait(); if (!pMoved) return; const to = Math.max(0, Math.round((l - dx - Math.sign(dx) * pW() * .3) / pW())) * pW(); pr.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' }); setTimeout(() => { pr.classList.remove('drag'); pMoved = false; }, 450); });
pr.addEventListener('click', e => { if (pMoved) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* ---------- hero banners ----------
     pos is a running number: 0 is the first banner, 1 the second and so on, wrapping both ways.
     Each banner slides a full width while its picture moves less, so the join looks like a moving mask. */
  const home = $('#home'), bans = $$('.ban'), dots = $$('.dots button:not(.pp)'), N = bans.length, mod = n => ((n % N) + N) % N;
  let pos = 0, raf = 0, drag = null, moved = false;
  function draw() {
    bans.forEach((b, n) => {
      let d = mod(n - pos); if (d > N / 2) d -= N;
      const on = Math.abs(d) < 1; b.classList.toggle('on', on); if (!on) return;
      b.style.transform = `translate3d(${d * 100}%,0,0)`; b.style.zIndex = d > 0 ? 2 : 1;
      b.style.setProperty('--dk', Math.abs(d) * .45);
      b.querySelector('img').style.transform = `translate3d(${-d * 62}%,0,0) scale(${1 + Math.abs(d) * .16})`;
    });
  }
  function dot() { const c = mod(Math.round(pos)); dots.forEach((d, i) => { d.classList.remove('cur'); d.removeAttribute('aria-current'); if (i === c) { void d.offsetWidth; d.classList.add('cur'); d.setAttribute('aria-current', 'true'); } }); bans.forEach((b, i) => b.inert = i !== c); }
  function slideTo(target, ms = 1150) {
    cancelAnimationFrame(raf); const from = pos, t0 = performance.now();
    const c = mod(target); dots.forEach((d, i) => d.classList.toggle('cur', i === c));
    const end = () => { pos = c; draw(); dot(); };
    if (calm) return end();
    const E = ms < 700 ? k => 1 - (1 - k) ** 3 : k => k < .5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2;
    (function f(t) { const k = clamp((t - t0) / ms); pos = from + (target - from) * E(k); draw(); k < 1 ? raf = requestAnimationFrame(f) : end(); })(t0);
  }
  const step = d => slideTo(Math.round(pos) + d);
  dots.forEach((b, i) => { b.onclick = () => { let d = i - mod(Math.round(pos)); if (d > N / 2) d -= N; if (d < -N / 2) d += N; if (d) step(d); }; b.addEventListener('animationend', e => { if (e.animationName === 'ring' && !drag) step(1); }); });
  $('#hPrev').onclick = () => step(-1); $('#hNext').onclick = () => step(1);
  $('#pp').onclick = e => { const p = home.classList.toggle('paused'); e.currentTarget.setAttribute('aria-label', p ? 'Play banners' : 'Pause banners'); e.currentTarget.querySelector('path').setAttribute('d', p ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'); };
  if (calm) { home.classList.add('paused'); $('#pp').hidden = true; }
  home.onkeydown = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
  const stage = $('#bans');
  stage.onpointerdown = e => { if (e.button) return; cancelAnimationFrame(raf); drag = { x: e.clientX, y: e.clientY, p: pos, t: e.timeStamp }; moved = false; };
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (!moved && Math.abs(dx) < 8) return; moved = true; stage.classList.add('drag'); pos = drag.p - clamp(dx / stage.offsetWidth, -.98, .98); draw(); });
  const drop = e => {
    if (!drag) return; const dx = e.clientX - drag.x, v = Math.abs(dx) / Math.max(1, e.timeStamp - drag.t), p = drag.p; drag = null; stage.classList.remove('drag');
    if (moved && e.type === 'pointerup' && (Math.abs(dx) > stage.offsetWidth * .22 || v > .45)) slideTo(dx < 0 ? Math.floor(p + .5) + 1 : Math.ceil(p - .5) - 1, 620); else if (pos !== Math.round(pos)) slideTo(Math.round(pos), 420);
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  stage.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  stage.ondragstart = e => e.preventDefault();
  draw(); setTimeout(dot, calm ? 0 : 1300);

  /* ---------- delivery / pickup ---------- */
  function drawWhere() {
    $$('[data-mode]').forEach(b => b.setAttribute('aria-checked', b.dataset.mode === mode));
    const L = mode === 'd' ? T.areas : T.branches.map(b => b.n); if (place >= L.length) place = 0;
    $('#placeL').textContent = mode === 'd' ? 'Deliver to' : 'Pick up from';
    $('#place').innerHTML = L.map((n, i) => `<option value="${i}" ${i === place ? 'selected' : ''}>${n}</option>`).join('');
    $('#placeN').innerHTML = mode === 'd' ? `Delivery is <b>${rs(T.fee)}</b>, from our DHA Central Park branch.` : `<b>${T.branches[place].a}</b>, ${T.branches[place].city}`;
  }
  $$('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; place = 0; drawWhere(); keep(); drawCart(); });
  $('#place').onchange = e => { place = +e.target.value; drawWhere(); keep(); drawCart(); };

/* ---------- smash burger tabs ---------- */
let smIdx = 0; const smDbl = {};
function drawSmash(n) {
  smIdx = n;
  const i = smash.items[n], two = !!smDbl[i.id], key = i.id + (two ? ':2' : '');
  $$('#stabs .stab').forEach((b, x) => { b.setAttribute('aria-selected', x === n); b.tabIndex = x === n ? 0 : -1; });
  $('#smashCard').innerHTML = `<article class="sc" data-id="${i.id}" data-item="${i.id}"><div class="im"><img src="${src(i)}" alt="${i.n}"></div><div class="tx"><h3>${i.n}</h3><p>${i.d}</p>
    <div class="sz" role="radiogroup" aria-label="${i.n} size"><button role="radio" data-size="1" aria-checked="${!two}">Single</button><button role="radio" data-size="2" aria-checked="${two}">Double</button></div>
    <div class="so"><strong>${rs(two ? i.p2 : i.p)}</strong><div class="sb">${buy(key)}</div></div></div></article>`;
    $('#smashCard').querySelectorAll('[data-size]').forEach(b => b.onclick = () => {
      const d = b.dataset.size === '2'; smDbl[i.id] = d;
      $('#smashCard').querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-checked', x === b));
      $('#smashCard .so strong').textContent = rs(d ? i.p2 : i.p);
      $('#smashCard .sb').innerHTML = buy(i.id + (d ? ':2' : ''));
    });
  }
  $('#stabs').onclick = e => { const b = e.target.closest('.stab'); if (b) drawSmash(+b.dataset.idx); };
  $('#stabs').onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const next = (smIdx + d + smash.items.length) % smash.items.length; drawSmash(next); $$('#stabs .stab')[next].focus(); };
  drawSmash(0);

/* ---------- drinks ---------- */
let dt = 0;
function drawDrinks() {
  $('#dtabs').innerHTML = T.drinks.map((g, n) => `<button role="tab" aria-selected="${n === dt}" tabindex="${n === dt ? 0 : -1}">${g.name}</button>`).join('');
  $('#rail').innerHTML = T.drinks[dt].items.map((i, n) => `<article class="dr" data-item="${i.id}" style="--i:${n}"><div class="im"><img class="${i.img ? 'lg' : ''}" src="${src(i)}" alt=""></div><h3>${i.n}${i.d ? ` <small>${i.d}</small>` : ''}</h3><div class="row"><strong>${rs(i.p)}</strong>${buy(i.id)}</div></article>`).join('');
  $('#rail').scrollLeft = 0;
  requestAnimationFrame(() => { const r = $('#rail'); $('.arrows').style.visibility = r.scrollWidth > r.clientWidth + 8 ? '' : 'hidden'; });
}
$('#dtabs').onclick = e => { const n = [...e.currentTarget.children].indexOf(e.target.closest('button')); if (n >= 0 && n !== dt) pick(n); };
$('#dtabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) pick((dt + d + T.drinks.length) % T.drinks.length); };
function pick(n) { const l = $('#dtabs').scrollLeft; dt = n; drawDrinks(); const r = $('#dtabs'), b = r.children[n]; r.scrollLeft = l; r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); b.focus({ preventScroll: true }); }
$('#rPrev').onclick = () => $('#rail').scrollBy({ left: -innerWidth * .6, behavior: 'smooth' });
$('#rNext').onclick = () => $('#rail').scrollBy({ left: innerWidth * .6, behavior: 'smooth' });

  /* ---------- branches ---------- */
  $('#blist').innerHTML = T.branches.map((b, n) => `<details name="b" ${n ? '' : 'open'}><summary>${b.n}<span>${b.city}</span></summary><div class="bd"><p>${b.a}<small>${b.s.map(s => s.split(' ')[1]).join(', ')}</small></p><a class="f" href="tel:${b.t.replace(' ', '')}">${b.t}</a><a class="btn" href="https://www.google.com/maps?q=${b.m}" target="_blank" rel="noopener">Get directions</a></div></details>`).join('');

  /* ---------- navigation overlay ---------- */
  const pics = { kids: 'kid-chicken', starters: 'nachos', soups: 'mushroom-soup', pasta: 'fettuccine', chicken: 'zapper', smash: 'popper', fish: 'fish-burger', grill: 'steak', quick: 'club', desserts: 'lava', drinks: 'blue-lagoon' };
  $('#navl').innerHTML = tabs.map((s, n) => `<li style="--i:${n}"><a href="#${s.id}" data-pic="${pics[s.id]}">${s.name}</a></li>`).join('') + `<li style="--i:${tabs.length}"><a href="#about" data-pic="popper">About</a></li><li style="--i:${tabs.length + 2}"><a href="#franchise" data-pic="outlet">Franchise</a></li><li style="--i:${tabs.length + 1}"><a href="#branches" data-pic="tayto">Branches</a></li>`;
  $$('#navl a').forEach(a => { a.onclick = () => $('#nav').close(); a.onmouseenter = a.onfocus = () => { const m = $('#navimg'); m.src = `img/${a.dataset.pic}.webp`; m.className = { popper: 'full', outlet: 'full', tayto: 'wm' }[a.dataset.pic] || ''; void m.offsetWidth; m.classList.add('sw'); }; });

/* ---------- search ---------- */
const line = (k, x = '') => { const i = parse(k), nt = notes[k]; return `<div class="li"><img class="${i.photo ? 'pf' : ''}" src="${src(i)}" alt=""><div><h3>${i.label}</h3><small>${x || rs(i.price)}</small>${nt ? `<span class="note-txt">Note: ${esc(nt)}</span>` : ''}</div>${buy(k)}</div>`; };
function find() {
  const q = $('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hit = q.length ? Object.values(all).filter(i => q.every(w => `${i.n} ${i.d || ''} ${i.sn}`.toLowerCase().includes(w))).map(i => i.id) : [...T.popular, 'baconator', 'kid-chicken'];
  $('#res').innerHTML = hit.length ? hit.slice(0, 40).map(k => line(k)).join('') : '<div class="empty"><h3>Nothing on the menu matches that</h3><p>Try a dish or an ingredient, such as mushroom, jalapeño or latte.</p></div>';
}
$('#q').oninput = find;

/* ---------- item details ---------- */
const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3z"/></svg>`;
function item(id) {
  const i = all[id]; if (!i) return;
  const savedNote = notes[id] || '';
  $('#itemB').innerHTML = `<div class="it"><div class="im ${i.photo ? 'ph' : ''}"><img src="${src(i)}" alt="${i.n}"></div><div class="tx"><h2>${i.n}</h2>${i.d ? `<p>${i.d}</p>` : ''}<strong>${rs(i.p)}</strong>
    <label class="it-note" for="itNote">Special instructions<textarea id="itNote" rows="2" placeholder="e.g. No onions, extra sauce, spicy...">${esc(savedNote)}</textarea></label>
    <div class="it-actions"><button class="btn" id="itAdd">Add to cart</button><a class="wa-btn" id="itWa" target="_blank" rel="noopener" href="#">${waIcon}Order on WhatsApp</a></div>
  </div></div>`;
  const waLink = () => {
    const note = $('#itNote').value.trim();
    const msg = `Hi Tayto, I would like to order:\n1 x ${i.n} (${rs(i.p)})${note ? `\nInstructions: ${note}` : ''}`;
    $('#itWa').href = `https://wa.me/${T.whatsapp}?text=${encodeURIComponent(msg)}`;
  };
  waLink();
  $('#itNote').oninput = waLink;
  $('#itAdd').onclick = e => change(id, 1, e.currentTarget, $('#itNote').value.trim());
  show('#item');
}

/* ---------- cart ---------- */
function drawCart() {
  const ks = Object.keys(cart), B = $('#cartB'), F = $('#cartF'), top = B.scrollTop;
  if (!ks.length) { B.innerHTML = `<div class="empty"><img src="img/la-honey.webp" alt=""><h3>Your order is empty</h3><p>Add something from the menu and it will show up here.</p><a class="btn" style="display:grid;place-items:center" href="#chicken" data-x>Start with chicken burgers</a></div>`; F.innerHTML = ''; return; }
  const more = T.goesWith.filter(k => !cart[k]);
  B.innerHTML = ks.map(k => line(k, rs(parse(k).price * cart[k]))).join('') + (more.length ? `<h3 class="gw">Goes well with it</h3>${more.map(k => line(k)).join('')}` : '');
  B.scrollTop = top;
  const s = sum(), fee = mode === 'd' ? T.fee : 0, to = mode === 'd' ? T.areas[place] : T.branches[place].n;
  const msg = `Hi Tayto, I would like to order:\n${ks.map(k => `${cart[k]} x ${parse(k).label} (${rs(parse(k).price * cart[k])})${notes[k] ? ` [Note: ${notes[k]}]` : ''}`).join('\n')}\n${mode === 'd' ? 'Delivery to ' + to : 'Pickup from ' + to}\nTotal before tax: ${rs(s + fee)}`;
  F.innerHTML = `<div><span>Food and drinks</span><span>${rs(s)}</span></div><div><span>${mode === 'd' ? 'Delivery to' : 'Pickup from'} ${to}</span><span>${fee ? rs(fee) : 'No fee'}</span></div><div class="t"><span>Total</span><span>${rs(s + fee)}</span></div><small>Tax is added when Tayto confirms your order.</small><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${T.whatsapp}?text=${encodeURIComponent(msg)}">Send order on WhatsApp</a>`;
}

/* ---------- dialogs and clicks ---------- */
const show = s => { const d = $(s); if (!d.open) d.showModal(); };
$$('[data-nav]').forEach(b => b.onclick = () => show('#nav')); $('#bCart').onclick = $('#barB').onclick = () => show('#cart');
$('#bSearch').onclick = () => { find(); show('#find'); $('#q').focus(); };
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); }));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-inc],[data-dec],[data-buy],[data-item]'); if (!b) return;
  const { inc, dec, buy: h, item: it } = b.dataset;
  if (inc) change(inc, 1, b);
  else if (dec) change(dec, -1);
  else if (h) change(h, 1, b);
  else if (it && !e.target.closest('.buy,.sz')) item(it);
});

/* ---------- scroll ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); if (e.target.matches('.card')) setTimeout(() => e.target.classList.add('done'), 1500); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.ttl,.card').forEach(e => seen.observe(e));
const spies = $$('[data-spy]');
const links = $$('header nav a'); let tick = false, view = 'home';
function onScroll() {
  tick = false; const y = scrollY, vh = innerHeight;
  document.body.classList.toggle('stuck', y > 40);
  if (view === 'franchise') {
    const s = $('#steps ol').getBoundingClientRect(), p = calm ? 1 : clamp((vh * .7 - s.top) / (s.height - 90));
    $('#steps ol').style.setProperty('--sp', p); $$('#steps li').forEach((l, n) => l.classList.toggle('lit', p >= n / 5));
  }
  if (!calm) { const f = $('#roll').getBoundingClientRect(); $('#roll').style.setProperty('--rx', 100 * (1 - ease(clamp((vh - f.top) / (vh * .4))))); }
  if (view !== 'home') return;
  let id = tabs[0].id; for (const s of spies) if (s.getBoundingClientRect().top < vh * .42) id = s.dataset.spy; spy(id);
  const top = s => $(s).getBoundingClientRect().top < vh * .42, on = top('#branches') ? 3 : top('#menu') ? 1 : 0;
  links.forEach((a, n) => a.classList.toggle('on', n === on));
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { cur = ''; onScroll(); });
document.fonts?.ready.then(() => { cur = ''; onScroll(); });

  /* ---------- about page ---------- */
  const sol = n => `<svg class="sol" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  $('#lgrid').innerHTML = T.branches.map(b => `<li class="loc"><span class="pin">${sol('pin')}</span><h3>${b.n}<small>${b.city}</small></h3><p>${b.a}</p><a class="ln" href="tel:${b.t.replace(' ', '')}">${sol('phone')}${b.t}</a><div class="svc">${b.s.map(s => { const [i, w] = s.split(' '); return `<span class="ln">${sol(i)}${w}</span>`; }).join('')}</div><a class="btn" href="https://www.google.com/maps?q=${b.m}" target="_blank" rel="noopener">Get directions</a></li>`).join('') +
    `<li class="loc new"><span class="pin">${sol('store')}</span><h3>Your city next?</h3><p>We are looking for franchise partners to open the next Tayto.</p><a class="btn" href="#franchise">See franchising</a></li>`;
  const vid = $('#vid');
  let stopped = calm;
  const vShow = () => { const p = vid.paused; $('#vPlay').setAttribute('aria-label', p ? 'Play video' : 'Pause video'); $('#vPlay path').setAttribute('d', p ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'); };
  vid.onplay = vid.onpause = vShow; vShow();
  const vGo = () => vid.play().catch(() => { });
  $('#vPlay').onclick = () => { stopped = !vid.paused; stopped ? vid.pause() : vGo(); };
  $('#vMute').onclick = e => { vid.muted = !vid.muted; e.currentTarget.setAttribute('aria-label', vid.muted ? 'Turn sound on' : 'Turn sound off'); e.currentTarget.querySelector('path').setAttribute('d', 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z' + (vid.muted ? 'M16 9.5l5 5M21 9.5l-5 5' : 'M15.5 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11')); if (vid.paused) { stopped = false; vGo(); } };
  const vSeen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? stopped || vGo() : vid.pause()), { threshold: .25 }); vSeen.observe(vid);

  /* ---------- franchise page ---------- */
  const KIT = [['paint', 'Interior design', 'The Tayto look, inside and out.', 'td'], ['pot', 'Kitchen equipment', 'Restaurant machinery and accessories.', 'td'], ['cap', 'Staff training', 'Hands-on, with our trainers.', 'td'], ['box', 'Opening inventory', 'Stock for day one.', 'td'], ['till', 'POS system', 'Part of the dine-in format.', 'd'], ['chair', 'Furniture', 'Seating for your dining area.', 'd']];
  function drawKit(f) { $$('[data-fmt]').forEach(b => b.setAttribute('aria-checked', b.dataset.fmt === f)); $('#fF').value = f === 't' ? 'Takeaway' : 'Dine-in'; $$('#kit li').forEach((l, n) => { const on = KIT[n][3].includes(f); l.classList.toggle('off', !on); l.querySelector('small').textContent = on ? KIT[n][2] : 'Dine-in only.'; }); }
  $('#kit').innerHTML = KIT.map(k => `<li>${sol(k[0])}<div>${k[1]}<small></small></div></li>`).join('');
  $$('[data-fmt]').forEach(b => b.onclick = () => { drawKit(b.dataset.fmt); draft(); }); drawKit('t');
  const ff = $('#ff'), need = { name: 'Enter your name.', phone: 'Enter a phone number we can call, such as 0311 1444095.', city: 'Enter the city you want to open in.' };
  const good = n => { const v = ff.elements[n].value.trim(); return n === 'phone' ? /^\+?[\d\s-]{10,16}$/.test(v) : v.length > 1; };
  const mark = (n, bad) => { const e = ff.elements[n]; e.classList.toggle('bad', bad); e.setAttribute('aria-invalid', bad); e.nextElementSibling.textContent = bad ? need[n] : ''; };
  function draft() {
    const d = Object.fromEntries(new FormData(ff)); try { sessionStorage.setItem('tayto-fr', JSON.stringify(d)); } catch { }
    $('#ffGo').href = `https://wa.me/${T.whatsapp}?text=` + encodeURIComponent(`Tayto franchise enquiry\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city}\nFormat: ${d.format}\nSite: ${d.site}${d.note ? '\nNote: ' + d.note : ''}`);
  }
  try { const d = JSON.parse(sessionStorage.getItem('tayto-fr') || '{}'); for (const k in d) if (ff.elements[k]) ff.elements[k].value = d[k]; } catch { }
  draft();
  ff.oninput = e => { if (need[e.target.name] && e.target.classList.contains('bad') && good(e.target.name)) mark(e.target.name, false); draft(); };
  ff.onsubmit = e => { e.preventDefault(); $('#ffGo').click(); };
  $('#ffGo').onclick = e => { const bad = Object.keys(need).filter(n => { const b = !good(n); mark(n, b); return b; }); if (bad.length) { e.preventDefault(); ff.elements[bad[0]].focus(); } };

  /* ---------- pages: #about and #franchise are their own views, every other link belongs to home ---------- */
  const VIEW = { about: 'about', locations: 'about', franchise: 'franchise', apply: 'franchise' }, NAME = { home: 'Tayto Cafe', about: 'About Tayto', franchise: 'Tayto franchise' };
  function route(first) {
    const h = location.hash.slice(1), v = VIEW[h] || 'home', was = view; view = v;
    for (const k in NAME) $('#v-' + k).hidden = k !== v;
    document.title = NAME[v]; links.forEach(a => a.classList.toggle('on', a.hash === '#' + v));
    if (v !== was || !first) { const t = h && h !== v && document.getElementById(h); if (t) t.scrollIntoView({ behavior: v === was && !calm ? 'smooth' : 'instant' }); else if (v !== was || h === v) scrollTo({ top: 0, behavior: v === was && !calm ? 'smooth' : 'instant' }); }
    cur = ''; onScroll();
  }
  addEventListener('hashchange', () => route());
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash && !e.defaultPrevented) { e.preventDefault(); route(); } });

  drawWhere(); drawDrinks(); route(true); sync('classic');
}
