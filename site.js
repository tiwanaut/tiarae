(() => {
const A = n => `assets/${n}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SWC = {Black:'#17120f','1B':'#1d1714','4':'#3b2519','27':'#b47b45','30':'#8b5029','33':'#5b2a1c','613':'#e5d1a0','350':'#a6432a',Burgundy:'#56152a'};
const swBg = c => { const [a, b] = c.split('/'); return {a:SWC[a], b:b ? SWC[b] : null}; };
const dot = c => { const {a, b} = swBg(c); return `<span class="dot" style="background:${a}">${b ? `<b style="background:${b}"></b>` : ''}</span>`; };
const swBtn = (s, i, on) => { const {a, b} = swBg(s); return `<button class="sw" role="radio" aria-checked="${on}" aria-label="${shadeName(s)}" data-i="${i}" style="background:${a}">${b ? `<b style="background:${b}"></b>` : ''}</button>`; };
const shadeName = s => /^\d/.test(s) && s !== '1B' ? `Colour ${s}` : s;

// Colour words for search (placeholders for TIARAE to confirm)
const WORDS = {Black:'black jet','1B':'black off-black natural','4':'brown dark brown chocolate','27':'blonde honey light brown caramel','30':'brown auburn copper','33':'auburn red dark brown','613':'blonde light platinum','30/33':'brown auburn red','27/613':'blonde honey','27/30':'brown blonde caramel','30/350':'red copper ginger','Burgundy':'burgundy red wine'};

const P = {
  amara:{name:'Amara Curls',first:'Amara',last:'Curls',price:'From ₦7,500',len:'12″ and 24″',lens:['12″','24″'],line:'Soft, bouncy curls',best:'Boho and French curls',img:'amara-b4.jpg',life:'g/amara-cam.jpg',hero:'g/girl1-3.jpg',heroPos:'50% 35%',
    shades:['Black','30/33','33','27/613','30','27/30','4'],imgs:['amara-b4.jpg','amara-b2.jpg','amara-b7.jpg','amara-b1.jpg','amara-b5.jpg','amara-b3.jpg','amara-b6.jpg'],
    blurb:'Defined curls with plenty of volume, in 12 and 24 inch lengths from ₦7,500.',
    desc:'Full, defined curls with plenty of volume. Choose 12 inches for a neater curl or 24 inches for a longer, fuller look.'},
  noa:{name:'Noa Straight',first:'Noa',last:'Straight',price:'₦14,500',len:'28″',lens:['28″'],line:'Sleek and polished',best:'Knotless and straight-backs',img:'noa-b5.jpg',life:'g/install-Noa-1.jpg',hero:'g/noa-cam.jpg',heroPos:'50% 40%',
    shades:['Black','27','30','4','33','Burgundy'],imgs:['noa-b2.jpg','noa-b5.jpg','noa-b4.jpg','noa-b3.jpg','noa-b1.jpg','noa-b6.jpg'],
    blurb:'Sleek straight hair in our longest length of 28 inches for ₦14,500.',
    desc:'Smooth, straight hair for clean and neat braids. At 28 inches it is our longest bundle, so there is plenty to work with.'},
  moriah:{name:'Moriah Wave',first:'Moriah',last:'Wave',price:'₦16,500',len:'26″',lens:['26″'],line:'Full, easy movement',best:'Goddess and boho waves',img:'moriah-b1.jpg',life:'g/clean-Moriah-2.jpg',hero:'g/moriah-cam.jpg',heroPos:'50% 22%',
    shades:['1B','33','613','30','30/350'],imgs:['moriah-b2.jpg','moriah-b1.jpg','moriah-b5.jpg','moriah-b3.jpg','moriah-b6.jpg'],
    blurb:'A soft body wave at 26 inches with a loose and flowing finish for ₦16,500.',
    desc:'A soft body wave with a full look and a loose finish. At 26 inches it gives braids movement without looking messy.'}
};
const KEYS = ['amara','noa','moriah'];
const SH = []; for (const k in P) P[k].shades.forEach((s, i) => SH.push({k, s, img:P[k].imgs[i]}));
const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 19.5s-7-4.4-7-9.6A4 4 0 0 1 12 7.7a4 4 0 0 1 7 2.2c0 5.2-7 9.6-7 9.6z"/></svg>';

const shadeCard = (x) => { const p = P[x.k]; return `<article class="card">
  <div class="ph"><img class="prod" src="${A(x.img)}" alt="${p.name} bundle in ${shadeName(x.s)}" loading="lazy">
    <button class="heart" aria-pressed="false" aria-label="Save ${p.name} in ${shadeName(x.s)} to wishlist" data-wish="${x.k}|${x.s}|${x.img}">${heartSvg}</button>
    <div class="quick"><span>Choose a length</span>${p.lens.map(l => `<button data-add="${x.k}|${x.s}|${x.img}|${l}">${l}</button>`).join('')}</div></div>
  <div class="nm">${p.name} <em>in ${shadeName(x.s)}</em></div>
  <div class="meta"><span>${p.price}</span><small>${dot(x.s)}${p.len}</small></div></article>`; };

// header hide on scroll
let lastY = 0; const hdr = $('#hdr');
const onScroll = y => { if (Math.abs(y - lastY) < 6) return; hdr.classList.toggle('up', y > lastY && y > 400 && !document.body.classList.contains('lock')); lastY = y; };

// smooth scroll
let lenis = null;
if (!reduce && window.Lenis) { lenis = new Lenis({duration:1.1, smoothWheel:true}); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); lenis.on('scroll', e => { onScroll(e.scroll); drift(); }); }
else addEventListener('scroll', () => { onScroll(scrollY); drift(); }, {passive:true});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, {offset:a.getAttribute('href') === '#top' ? -200 : -120}) : t.scrollIntoView({behavior:'smooth'}); }));

// hero: the statement settles, then the photographs rise in
const startHero = () => requestAnimationFrame(() => document.body.classList.add('loaded'));
const first = $('.hero-ph img'); first && first.complete ? startHero() : (first.onload = startHero, setTimeout(startHero, 1200));
const hps = $$('.hp');
function drift() { if (reduce || innerWidth < 1000) return; const y = window.scrollY || (lenis ? lenis.scroll : 0); if (y > innerHeight * 1.4) return; hps.forEach((h, i) => { const im = h.firstElementChild; im.style.translate = `0 ${Math.min(y * [0.07, 0.04, 0.07][i], 60)}px`; }); }

// collection: one card per texture; a shade swaps the photograph
$('#collection').innerHTML = KEYS.map(k => { const p = P[k]; return `<article class="pc rv" data-k="${k}">
  <div class="ph"><a href="wireframes/#pdp-a" tabindex="-1" aria-hidden="true"><img class="prod" src="${A(p.imgs[0])}" alt="" loading="lazy"></a>
    <button class="heart" aria-pressed="false" aria-label="Save ${p.name} to wishlist" data-wish="${k}|${p.shades[0]}|${p.imgs[0]}">${heartSvg}</button>
    <div class="quick"><span>Add to cart</span>${p.lens.map(l => `<button data-add="${k}|${p.shades[0]}|${p.imgs[0]}|${l}">${l}</button>`).join('')}</div></div>
  <div class="pc-h"><h3 class="serif"><a href="wireframes/#pdp-a">${p.name}</a></h3><span>${p.price}</span></div>
  <p class="pc-l">${p.line}, ${p.len}</p>
  <div class="pc-sw"><div role="radiogroup" aria-label="${p.name} shade">${p.shades.map((s, i) => swBtn(s, i, i === 0)).join('')}</div><span class="pc-n" aria-live="polite">${shadeName(p.shades[0])}</span></div></article>`; }).join('');
$('#collection').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; const c = b.closest('.pc'), k = c.dataset.k, p = P[k], i = +b.dataset.i, s = p.shades[i];
  $$('.sw', c).forEach(x => x.setAttribute('aria-checked', x === b)); $('.pc-n', c).textContent = shadeName(s);
  const img = $('img.prod', c); img.style.opacity = 0; setTimeout(() => { img.onload = () => img.style.opacity = 1; img.src = A(p.imgs[i]); }, 180);
  $('[data-wish]', c).dataset.wish = `${k}|${s}|${p.imgs[i]}`; $$('[data-add]', c).forEach(x => { const l = x.dataset.add.split('|')[3]; x.dataset.add = `${k}|${s}|${p.imgs[i]}|${l}`; }); });

// cursor label over the films (mouse only)
const cur = (() => { if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return {set(){}}; const el = document.createElement('div'); el.className = 'cur'; el.innerHTML = '<span></span>'; document.body.appendChild(el);
  let x = 0, y = 0, tx = 0, ty = 0; addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; }, {passive:true});
  const loop = () => { x += (tx - x) * .18; y += (ty - y) * .18; el.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); }; loop();
  return {el, set(t) { el.firstChild.textContent = t; }, on(t) { this.set(t); el.classList.add('on'); }, off() { el.classList.remove('on'); }}; })();

// community: films and stills from different installs, captioned by style only
const TILES = [['f','amara','Boho knotless','Five bundles, a week after install'],['s','g/amara-cam.jpg','Half-up with curly ends','Photographed in Lagos'],['f','moriah','Cornrow updo with curls','Four bundles'],['s','g/girl3-5.jpg','Floor-length knotless','Eight bundles'],['f','noa','Waist-length knotless','Six bundles, fresh from the chair']];
$('#films').innerHTML = TILES.map(([t, k, n, d]) => t === 'f' ? `<div class="film rv"><div class="ph" tabindex="0" role="button" aria-label="Play film: ${n}">
  <video src="${A('film/' + k + '.mp4')}" poster="${A('film/' + k + '.jpg')}" muted loop playsinline preload="none"></video><span class="play" aria-hidden="true"></span>
  <div class="ctl"><button class="snd" aria-label="Turn sound on">Sound</button></div><div class="prog"><i></i></div></div>
  <div class="film-cap"><b>${n}</b><small>${d}</small></div></div>` : `<div class="still rv"><div class="ph"><img src="${A(k)}" alt="${n}" loading="lazy"></div><div class="film-cap"><b>${n}</b><small>${d}</small></div></div>`).join('');
const films = $('#films'); const fine = matchMedia('(hover: hover)').matches;
const play = f => { $$('.film', films).forEach(o => { if (o !== f) { o.classList.remove('on'); $('video', o).pause(); } }); f.classList.add('on'); films.classList.add('playing'); $('video', f).play().catch(() => {}); };
const stop = f => { f.classList.remove('on'); $('video', f).pause(); if (!$('.film.on', films)) films.classList.remove('playing'); };
$$('.film', films).forEach(f => { const v = $('video', f), ph = $('.ph', f);
  if (fine) { ph.addEventListener('mouseenter', () => { play(f); cur.on && cur.on(v.muted ? 'Sound on' : 'Sound off'); }); ph.addEventListener('mouseleave', () => { stop(f); cur.off && cur.off(); }); }
  ph.addEventListener('click', e => { if (e.target.closest('.snd')) return; if (fine) { v.muted = !v.muted; cur.set(v.muted ? 'Sound on' : 'Sound off'); return; } f.classList.contains('on') ? stop(f) : play(f); });
  ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.contains('on') ? stop(f) : play(f); } });
  $('.snd', f).addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; e.target.textContent = v.muted ? 'Sound' : 'Mute'; e.target.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); });
  v.addEventListener('timeupdate', () => { $('.prog i', f).style.width = (v.currentTime / v.duration * 100 || 0) + '%'; }); });

const fBar = $('#filmsBar'); const fSync = () => { const m = films.scrollWidth - films.clientWidth; const w = films.clientWidth / films.scrollWidth; fBar.style.width = w * 100 + '%'; fBar.style.marginLeft = (m ? films.scrollLeft / m : 0) * (1 - w) * 100 + '%'; };
films.addEventListener('scroll', fSync, {passive:true}); addEventListener('resize', fSync); fSync();
$$('.films-nav .arr').forEach(b => b.addEventListener('click', () => { const t = $('.film, .still', films).offsetWidth + 20; films.scrollBy({left:+b.dataset.dir * t, behavior:'smooth'}); }));

// reviews: the words, a first name and a place (placeholders for TIARAE to replace)
const REV = [['My braider asked where I got it. No tangling at all, and the curls held for six weeks.','Ada','Lekki'],['Exactly the shade in the photos, which is the first time that has happened to me online.','Tolu','Yaba'],['Light on my head, and it still looked fresh at week five.','Chioma','Ikeja'],['It arrived the next morning, just in time for my appointment.','Bisi','Surulere'],['So easy to work with that my braider finished an hour early.','Ngozi','Ajah'],['I have reordered three times and the quality is the same every time.','Funmi','Gbagada']];
const rc = (r, hide) => `<figure class="rc"${hide ? ' aria-hidden="true"' : ''}><span class="stars" role="img" aria-label="5 out of 5"><svg viewBox="0 0 12 12"><path d="M6 .8l1.55 3.3 3.6.45-2.65 2.5.68 3.57L6 8.85 2.82 10.62l.68-3.57L.85 4.55l3.6-.45z"/></svg><svg viewBox="0 0 12 12"><path d="M6 .8l1.55 3.3 3.6.45-2.65 2.5.68 3.57L6 8.85 2.82 10.62l.68-3.57L.85 4.55l3.6-.45z"/></svg><svg viewBox="0 0 12 12"><path d="M6 .8l1.55 3.3 3.6.45-2.65 2.5.68 3.57L6 8.85 2.82 10.62l.68-3.57L.85 4.55l3.6-.45z"/></svg><svg viewBox="0 0 12 12"><path d="M6 .8l1.55 3.3 3.6.45-2.65 2.5.68 3.57L6 8.85 2.82 10.62l.68-3.57L.85 4.55l3.6-.45z"/></svg><svg viewBox="0 0 12 12"><path d="M6 .8l1.55 3.3 3.6.45-2.65 2.5.68 3.57L6 8.85 2.82 10.62l.68-3.57L.85 4.55l3.6-.45z"/></svg></span><blockquote>${r[0]}</blockquote><figcaption><b class="serif">${r[1]}</b><span>${r[2]}</span></figcaption></figure>`;
$('#ticker').innerHTML = REV.map(r => rc(r)).join('') + REV.map(r => rc(r, 1)).join('');

// headings: each word rises from a mask
$$('.hero h1, h2.d2').forEach(hd => { let i = 0; const wrap = n => { const s = document.createElement('span'); s.className = 'w'; const t = document.createElement('span'); t.style.transitionDelay = (i++ * 70) + 'ms'; t.appendChild(n); s.appendChild(t); return s; };
  [...hd.childNodes].forEach(n => { if (n.nodeType === 3) { const parts = n.nodeValue.split(/(\s+)/); const frag = document.createDocumentFragment(); parts.forEach(p => { if (!p) return; frag.appendChild(/\s/.test(p) ? document.createTextNode(p) : wrap(document.createTextNode(p))); }); hd.replaceChild(frag, n); } else if (n.nodeType === 1 && n.tagName !== 'BR') { hd.replaceChild(wrap(n.cloneNode(true)), n); } });
  hd.classList.add('split'); });

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el => { el.style.transitionDelay = (el.parentElement.children.length > 1 ? [...el.parentElement.children].indexOf(el) % 4 * 90 : 0) + 'ms'; io.observe(el); });

// wishlist, cart and toast
let wish = 0, cart = 0, tt;
const toast = (img, t, s, link, href) => { const el = $('#toast'); $('#toastImg').src = A(img); $('#toastT').textContent = t; $('#toastS').textContent = s; $('#toastL').textContent = link; $('#toastL').href = href;
  hdr.classList.remove('up'); el.hidden = false; requestAnimationFrame(() => el.classList.add('in')); clearTimeout(tt); tt = setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.hidden = true, 400); }, 3200); };
const setCount = (id, n) => { const c = $(id); c.textContent = n; c.hidden = !n; };
document.addEventListener('click', e => {
  const h = e.target.closest('[data-wish]'); if (h) { e.preventDefault(); const on = h.getAttribute('aria-pressed') !== 'true'; h.setAttribute('aria-pressed', on); wish += on ? 1 : -1; setCount('#wishCount', wish);
    if (on) { const [k, s, img] = h.dataset.wish.split('|'); toast(img, 'Saved to your wishlist', `${P[k].name} in ${shadeName(s)}`, `View wishlist (${wish})`, 'wireframes/#acct-wish'); } return; }
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); const [k, s, img, l] = a.dataset.add.split('|'); cart += 1; setCount('#cartCount', cart); toast(img, 'Added to your cart', `${P[k].name} in ${shadeName(s)} at ${l.replace('″', ' inches')}`, 'View cart', 'wireframes/#pdp-bag'); }
});

// modals
let open = null, opener = null;
const show = id => { if (open) hide(true); opener = document.activeElement; const m = $('#m-' + id); open = m; document.body.classList.add('lock'); lenis && lenis.stop();
  if (id !== 'search') { const s = $('#scrim'); s.hidden = false; requestAnimationFrame(() => s.classList.add('in')); }
  m.hidden = false; requestAnimationFrame(() => m.classList.add('in')); setTimeout(() => { const f = $('input:not([tabindex="-1"]), button:not(.x)', m); f && f.focus({preventScroll:true}); }, 60); };
const hide = quick => { if (!open) return; const m = open; open = null; m.classList.remove('in'); $('#scrim').classList.remove('in'); document.body.classList.remove('lock'); lenis && lenis.start();
  setTimeout(() => { m.hidden = true; if (!open) $('#scrim').hidden = true; }, quick ? 0 : 400); opener && opener.focus && opener.focus({preventScroll:true}); };
$$('[data-open]').forEach(b => b.addEventListener('click', () => show(b.dataset.open)));
$$('[data-close]').forEach(b => b.addEventListener('click', () => hide()));
$('#scrim').addEventListener('click', () => hide());
addEventListener('keydown', e => { if (e.key === 'Escape') hide(); if (e.key === 'Tab' && open) { const f = $$('button, input:not([tabindex="-1"]), a[href]', open).filter(x => !x.closest('[hidden]')); if (!f.length) return; const [a, z] = [f[0], f[f.length - 1]]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });

// newsletter pop-up: 6 s into the first visit, or on exit intent; once per session here (30 days on the live site)
const seen = () => sessionStorage.getItem('tiaraeNews');
const popNews = () => { if (seen() || open) return; sessionStorage.setItem('tiaraeNews', 1); show('news'); };
setTimeout(popNews, 6000);
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8) popNews(); });

// forms: inline validation and a confirmation in place (sending is wired up by the TIARAE team)
const DONE = {news:'Thank you. You are on the list.', pop:'Thank you. Your 10% code is on its way to your inbox.', list:'Sent. Your bundle list and code are on their way.'};
$$('form[data-form]').forEach(f => { const em = $('input[type=email]', f), msg = f.parentElement.querySelector('[data-msg]'), base = msg ? msg.textContent : '';
  em.addEventListener('input', () => { f.classList.remove('err'); em.removeAttribute('aria-invalid'); if (msg) msg.textContent = base; });
  f.addEventListener('submit', e => { e.preventDefault();
    if (!em.value.trim() || !em.checkValidity()) { f.classList.add('err'); em.setAttribute('aria-invalid', 'true'); if (msg) { msg.textContent = 'Please enter a valid email address.'; msg.classList.add('bad'); } em.focus(); return; }
    if (msg) msg.classList.remove('bad');
    const btn = $('button[type=submit]', f); btn.disabled = true; btn.classList.add('busy');
    setTimeout(() => { f.classList.add('sent'); f.hidden = true; if (msg) { msg.textContent = DONE[f.dataset.form]; msg.classList.add('good'); } }, 500); }); });

// bundle finder (counts are placeholders for TIARAE to confirm)
const STY = ['Boho knotless','French curls','Knotless','Straight-back','Goddess braids'], LEN = ['Shoulder','Mid-back','Waist','Bum'];
const BASE = {Shoulder:3, 'Mid-back':4, Waist:5, Bum:6}, ADJ = {'Boho knotless':0, 'French curls':0, Knotless:1, 'Straight-back':-1, 'Goddess braids':0};
const F = {style:'Boho knotless', len:'Waist', tex:'amara'};
$('[data-g=style]').innerHTML = STY.map(x => `<button class="chip" aria-pressed="${x === F.style}" data-v="${x}">${x}</button>`).join('');
$('[data-g=len]').innerHTML = LEN.map(x => `<button class="chip" aria-pressed="${x === F.len}" data-v="${x}">${x}</button>`).join('');
$('[data-g=tex]').innerHTML = KEYS.map(k => `<button class="tex" aria-pressed="${k === F.tex}" data-v="${k}"><span><img src="${A(P[k].img)}" alt=""></span>${P[k].name}</button>`).join('');
$$('[data-g]').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); F[g.dataset.g] = b.dataset.v; }));
let fsh = 1;
const result = () => { const p = P[F.tex]; const n = Math.max(3, BASE[F.len] + ADJ[F.style]);
  const short = F.tex === 'amara' && (F.len === 'Shoulder' || F.len === 'Mid-back');
  const inches = F.tex === 'amara' ? (short ? 12 : 24) : F.tex === 'noa' ? 28 : 26;
  const each = F.tex === 'amara' ? (short ? 7500 : 9000) : F.tex === 'noa' ? 14500 : 16500;
  fsh = Math.min(fsh, p.shades.length - 1);
  $('#rImg').src = A(p.imgs[fsh]); $('#rImg').alt = `${p.name} bundle`;
  $('#rFor').textContent = `For ${F.len.toLowerCase()}-length ${F.style.toLowerCase()}`;
  $('#rN').innerHTML = `${n} <em>bundles</em>`;
  $('#rLine').textContent = `${p.name} in ${shadeName(p.shades[fsh])} at ${inches} inches, ₦${(n * each).toLocaleString('en-GB')} in total`;
  $('#rSw').innerHTML = p.shades.map((s, i) => swBtn(s, i, i === fsh)).join('');
  $('#rAdd').dataset.n = n; };
$('#rSw').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; fsh = +b.dataset.i; result(); });
$('#fGo').addEventListener('click', () => { result(); $('#fs1').hidden = true; $('#fs2').hidden = false; $('#fBack').focus(); });
$('#fBack').addEventListener('click', () => { $('#fs2').hidden = true; $('#fs1').hidden = false; });
$('#rAdd').addEventListener('click', () => { const p = P[F.tex], n = +$('#rAdd').dataset.n; cart += n; setCount('#cartCount', cart); hide(); setTimeout(() => toast(p.imgs[fsh], 'Added to your cart', `${n} bundles of ${p.name} in ${shadeName(p.shades[fsh])}`, 'View cart', 'wireframes/#pdp-bag'), 300); setTimeout(() => { $('#fs2').hidden = true; $('#fs1').hidden = false; }, 500); });

// search: names and plain colour words
const q = $('#q');
const POP = ['30','4','613','Burgundy'];
const renderSearch = () => { const v = q.value.trim().toLowerCase();
  if (!v) { $('#sHead').textContent = 'Popular shades'; $('#sList').innerHTML = POP.map(s => `<button data-q="${s === 'Burgundy' ? 'burgundy' : WORDS[s].split(' ')[0]}">${dot(s)}${shadeName(s)}</button>`).join(''); $('#sRes').innerHTML = [4, 10, 15].map(i => shadeCard(SH[i])).join(''); return; }
  const hits = SH.filter(x => (`${P[x.k].name} ${shadeName(x.s)} ${x.s} ${WORDS[x.s] || ''}`).toLowerCase().includes(v));
  const shades = [...new Set(hits.map(x => x.s))];
  $('#sHead').textContent = shades.length ? 'Shades' : 'No matches';
  $('#sList').innerHTML = shades.slice(0, 6).map(s => `<button data-q="${s.toLowerCase()}">${dot(s)}${shadeName(s)}</button>`).join('');
  $('#sRes').innerHTML = hits.length ? hits.slice(0, 3).map(shadeCard).join('') : `<p class="s-empty">Try a texture such as Amara, or a colour such as brown, blonde or red.</p>`; };
q.addEventListener('input', renderSearch);
$('#sList').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; q.value = b.dataset.q; renderSearch(); q.focus(); });
renderSearch();
})();
