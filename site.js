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
  amara:{name:'Amara Curls',first:'Amara',last:'Curls',price:'From ₦7,500',len:'12″ and 24″',lens:['12″','24″'],line:'Soft, bouncy curls',best:'Boho and French curls',img:'amara-b4.jpg',life:'girl4-5.jpg',hero:'amara-cam.jpg',heroPos:'50% 30%',
    shades:['Black','30/33','33','27/613','30','27/30','4'],imgs:['amara-b4.jpg','amara-b2.jpg','amara-b7.jpg','amara-b1.jpg','amara-b5.jpg','amara-b3.jpg','amara-b6.jpg'],
    blurb:'Defined curls with plenty of volume, in 12 and 24 inch lengths from ₦7,500.',
    desc:'Full, defined curls with plenty of volume. Choose 12 inches for a neater curl or 24 inches for a longer, fuller look.'},
  noa:{name:'Noa Straight',first:'Noa',last:'Straight',price:'₦14,500',len:'28″',lens:['28″'],line:'Sleek and polished',best:'Knotless and straight-backs',img:'noa-b5.jpg',life:'install-Noa-1.jpg',hero:'noa-cam.jpg',heroPos:'50% 40%',
    shades:['Black','27','30','4','33','Burgundy'],imgs:['noa-b2.jpg','noa-b5.jpg','noa-b4.jpg','noa-b3.jpg','noa-b1.jpg','noa-b6.jpg'],
    blurb:'Sleek straight hair in our longest length of 28 inches for ₦14,500.',
    desc:'Smooth, straight hair for clean and neat braids. At 28 inches it is our longest bundle, so there is plenty to work with.'},
  moriah:{name:'Moriah Wave',first:'Moriah',last:'Wave',price:'₦16,500',len:'26″',lens:['26″'],line:'Full, easy movement',best:'Goddess and boho waves',img:'moriah-b1.jpg',life:'clean-Moriah-2.jpg',hero:'moriah-cam.jpg',heroPos:'50% 22%',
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
if (!reduce && window.Lenis) { lenis = new Lenis({duration:1.1, smoothWheel:true}); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); lenis.on('scroll', e => { onScroll(e.scroll); stack(); }); }
else addEventListener('scroll', () => { onScroll(scrollY); stack(); }, {passive:true});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, {offset:a.getAttribute('href') === '#top' ? -200 : -120}) : t.scrollIntoView({behavior:'smooth'}); }));

// hero: text on the left, the three textures rotate on the right
const HERO = ['amara','moriah','noa'];
const DUR = 6500;
$('#heroMedia').innerHTML = HERO.map((k, i) => `<a class="slide${i === 0 ? ' on' : ''}" href="#shop" aria-hidden="${i !== 0}" tabindex="${i === 0 ? 0 : -1}"><img src="${A(P[k].hero)}" alt="${P[k].name} braided and worn" style="object-position:${P[k].heroPos}"${i ? ' loading="lazy"' : ''}></a>`).join('');
$('#heroTabs').innerHTML = HERO.map((k, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}"><i><b></b></i><span class="serif">${P[k].name}</span><small>${P[k].price}</small></button>`).join('');
let hi = 0, htimer = null, hstart = 0, hleft = DUR, hpaused = false;
const slides = $$('#heroMedia .slide'), htabs = $$('#heroTabs button');
const setHero = i => { if (i === hi) return; const prev = hi; hi = i;
  slides.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('was', j === prev); s.setAttribute('aria-hidden', j !== i); s.tabIndex = j === i ? 0 : -1; });
  htabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.classList.remove('run'); });
  if (!reduce) { void htabs[i].offsetWidth; htabs[i].classList.add('run'); }
  hleft = DUR; schedule(); };
const schedule = () => { clearTimeout(htimer); if (reduce || hpaused) return; hstart = performance.now(); htimer = setTimeout(() => setHero((hi + 1) % HERO.length), hleft); };
const pause = () => { if (hpaused) return; hpaused = true; clearTimeout(htimer); hleft -= performance.now() - hstart; $('.hero').classList.add('paused'); };
const resume = () => { if (!hpaused) return; hpaused = false; $('.hero').classList.remove('paused'); schedule(); };
htabs.forEach(t => t.addEventListener('click', () => setHero(+t.dataset.i)));
$('#heroTabs').addEventListener('keydown', e => { if (!['ArrowLeft','ArrowRight'].includes(e.key)) return; const n = (hi + (e.key === 'ArrowRight' ? 1 : -1) + 3) % 3; setHero(n); htabs[n].focus(); });
$('.hero').addEventListener('mouseenter', pause); $('.hero').addEventListener('mouseleave', resume);
$('.hero').addEventListener('focusin', pause); $('.hero').addEventListener('focusout', resume);
document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
const startHero = () => requestAnimationFrame(() => { document.body.classList.add('loaded'); if (!reduce) { htabs[0].classList.add('run'); setTimeout(schedule, 0); } });
const first = $('#heroMedia img'); first.complete ? startHero() : (first.onload = startHero, setTimeout(startHero, 1200));

// collection: the bundle on white covers the photo on hover
$('#collection').innerHTML = KEYS.map(k => { const p = P[k]; return `<article class="col-card rv">
  <a class="ph" href="wireframes/#shop-c" aria-label="Shop ${p.name}"><img src="${A(p.life)}" alt="${p.name} installed" loading="lazy" style="object-position:50% 30%"><span class="over"><img src="${A(p.img)}" alt="" loading="lazy"></span></a>
  <h3>${p.name}</h3><p>${p.blurb}</p><a class="lk" href="wireframes/#shop-c">Shop ${p.name}</a></article>`; }).join('');

// compare band, with the details folded away
$('#compare').innerHTML = KEYS.map(k => { const p = P[k]; return `<div class="rv"><div class="ph"><img class="prod" src="${A(p.img)}" alt="${p.name} bundle" loading="lazy"></div>
  <h3>${p.name}</h3><div class="line">${p.line}</div><div class="cmp-price">${p.price}</div>
  <button class="more" aria-expanded="false" aria-controls="more-${k}">Details<i aria-hidden="true"></i></button>
  <div class="more-b" id="more-${k}"><div><dl><div><dt>Best for</dt><dd>${p.best}</dd></div><div><dt>Lengths</dt><dd>${p.len}</dd></div><div><dt>Shades</dt><dd>${p.shades.length} shades</dd></div></dl></div></div>
  <a class="btn iv w" href="wireframes/#pdp-a">Shop ${p.name}</a></div>`; }).join('');
$$('#compare .more').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-expanded') !== 'true'; $$('#compare .more').forEach(x => x.setAttribute('aria-expanded', on)); $('#compare').classList.toggle('open', on); }));

// best sellers
$('#best').innerHTML = [1, 17, 7, 4, 13, 9, 3, 15].map(i => shadeCard(SH[i])).join('');
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const t = $('#' + b.dataset.scroll); t.scrollBy({left:(t.clientWidth / 4 + 6) * +b.dataset.dir, behavior:'smooth'}); }));

// shop by shade: one texture at a time, every shade photographed
let sk = 'amara', si = 0;
$('#spotTabs').innerHTML = KEYS.map(k => `<button role="tab" aria-selected="${k === sk}" data-k="${k}">${P[k].name}</button>`).join('');
const spotImg = $('#spotImg');
const swapImg = (src, alt) => { spotImg.style.opacity = 0; setTimeout(() => { spotImg.onload = () => spotImg.style.opacity = 1; spotImg.src = src; spotImg.alt = alt; }, 220); };
const renderSpot = (fade) => { const p = P[sk];
  $('#spotP').textContent = p.desc;
  $('#spotSw').innerHTML = p.shades.map((s, i) => swBtn(s, i, i === si)).join('');
  $('#spotTh').innerHTML = p.shades.map((s, i) => `<button data-i="${i}" aria-current="${i === si}" aria-label="${shadeName(s)}"><span><img src="${A(p.imgs[i])}" alt="" loading="lazy"></span><em>${s}</em></button>`).join('');
  $('#spotName').textContent = shadeName(p.shades[si]);
  $('#spotBtn').textContent = `Shop ${p.name}`; $('#spotPrice').textContent = p.price;
  const src = A(p.imgs[si]), alt = `${p.name} bundle in ${shadeName(p.shades[si])}`;
  fade ? swapImg(src, alt) : (spotImg.src = src, spotImg.alt = alt); };
const setShade = i => { if (i === si) return; si = i; const p = P[sk];
  $$('#spotSw .sw').forEach(b => b.setAttribute('aria-checked', +b.dataset.i === i)); $$('#spotTh button').forEach(b => b.setAttribute('aria-current', +b.dataset.i === i));
  $('#spotName').textContent = shadeName(p.shades[i]); swapImg(A(p.imgs[i]), `${p.name} bundle in ${shadeName(p.shades[i])}`); };
$('#spotTabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b || b.dataset.k === sk) return; sk = b.dataset.k; si = 0; $$('#spotTabs button').forEach(x => x.setAttribute('aria-selected', x === b)); renderSpot(true); });
$('.spot').addEventListener('click', e => { const b = e.target.closest('#spotSw .sw, #spotTh button'); if (b) setShade(+b.dataset.i); });
renderSpot(false);

// films
const FILMS = [['amara','Amara Curls in Black at 24 inches','Boho knotless with five bundles, a week after install.'],['noa','Noa Straight in Colour 4 at 28 inches','Waist-length knotless with six bundles.'],['moriah','Moriah Wave in 1B at 26 inches','A cornrow updo with loose curls, using four bundles.']];
$('#films').innerHTML = FILMS.map(([k, t, d]) => `<div class="film rv"><div class="ph" tabindex="0" role="button" aria-label="Play film: ${t}">
  <video src="${A('film/' + k + '.mp4')}" poster="${A('film/' + k + '.jpg')}" muted loop playsinline preload="none"></video><span class="play" aria-hidden="true"></span>
  <div class="ctl"><button class="snd" aria-label="Turn sound on">Sound</button></div><div class="prog"><i></i></div></div>
  <div class="film-cap"><div><b>${t}</b><small>${d}</small></div><a class="lk" href="wireframes/#pdp-a">Shop</a></div></div>`).join('');
const films = $('#films'); const fine = matchMedia('(hover: hover)').matches;
const play = f => { $$('.film', films).forEach(o => { if (o !== f) { o.classList.remove('on'); $('video', o).pause(); } }); f.classList.add('on'); films.classList.add('playing'); $('video', f).play().catch(() => {}); };
const stop = f => { f.classList.remove('on'); $('video', f).pause(); if (!$('.film.on', films)) films.classList.remove('playing'); };
$$('.film', films).forEach(f => { const v = $('video', f), ph = $('.ph', f);
  if (fine) { ph.addEventListener('mouseenter', () => play(f)); ph.addEventListener('mouseleave', () => stop(f)); }
  ph.addEventListener('click', e => { if (e.target.closest('.snd')) return; f.classList.contains('on') && !fine ? stop(f) : play(f); });
  ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.contains('on') ? stop(f) : play(f); } });
  $('.snd', f).addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; e.target.textContent = v.muted ? 'Sound' : 'Mute'; e.target.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); });
  v.addEventListener('timeupdate', () => { $('.prog i', f).style.width = (v.currentTime / v.duration * 100 || 0) + '%'; }); });

// inspiration
const INS = [['girl2-3.jpg','Moriah Wave in 1B','Four bundles at 26 inches'],['girl1-5.jpg','Amara Curls in Colour 33','Five bundles at 24 inches'],['girl3-5.jpg','Noa Straight in Black','Six bundles at 28 inches'],['clean-Moriah-4.jpg','Moriah Wave in Colour 30','Four bundles at 26 inches']];
$('#inspo').innerHTML = INS.map(([im, t, t2]) => `<div class="it"><div class="ph"><img src="${A(im)}" alt="${t}" loading="lazy" style="object-position:50% 30%"></div><div class="t">${t}</div><div class="t2">${t2}</div><a class="lk" href="wireframes/#pdp-a">Shop the look</a></div>`).join('');

// reviews ticker
const REV = [['My braider asked where I got it. No tangling, and the curls held for six weeks.','Ada O., Lekki','Amara Curls in Colour 30/33'],['Exactly the shade in the photos. First time that has happened to me online.','Tolu A., Yaba','Noa Straight in Colour 4'],['Light on my head, and it still looked fresh at week five.','Chioma E., Ikeja','Moriah Wave in Colour 30'],['Arrived the next morning, just in time for my appointment.','Bisi K., Surulere','Amara Curls in Black'],['So easy to install that my braider finished an hour early.','Ngozi U., Ajah','Noa Straight in Black'],['I have reordered three times and the quality is the same every time.','Funmi B., Gbagada','Moriah Wave in 1B']];
const rc = ([t, by, pr]) => `<figure class="rc"><span class="stars" aria-label="5 out of 5">★★★★★</span><p>${t}</p><figcaption class="by"><b>${by}</b><span>${pr}</span></figcaption></figure>`;
$('#ticker').innerHTML = REV.map(rc).join('') + REV.map(rc).join('').replaceAll('<figure class="rc"', '<figure class="rc" aria-hidden="true"');

// the TIARAE standard: three stacked cards, each shown with what it promises rather than a photo
const ALL = ['Black','1B','4','27','30','33','613','30/33','27/613','27/30','30/350','Burgundy'];
const STD = [
  ['Worth the sit','The hair should be worth every hour in the chair.','s1',
    `<figure class="quote"><blockquote class="serif">“Seven hours in the chair, and six weeks later it still looked like the first day.”</blockquote><figcaption>Adaeze N., Lekki, wearing Moriah Wave</figcaption></figure>`],
  ['Nothing lost on the way','The shade you choose on screen is the shade that arrives.','s2',
    `<div class="shades">${ALL.map(s => `<span>${dot(s)}<small>${s}</small></span>`).join('')}</div><p class="viz-note">Twelve shades, each photographed in daylight without filters.</p>`],
  ['Priced to come back','Fair prices and the same hair with every order.','s3',
    `<div class="price"><small>Bundles from</small><span class="serif">₦7,500</span><small>The same price and the same hair every time you reorder.</small></div>`]
];
$('#std').innerHTML = STD.map(([h, t, c, viz], i) => `<article class="scard ${c}" style="top:${170 + i * 22}px"><div class="viz">${viz}</div><div class="lab"><h3 class="serif">${h}</h3><p>${t}</p></div></article>`).join('');
const cards = $$('.scard');
function stack() { if (reduce || innerWidth < 1000) return; cards.forEach((c, i) => { const next = cards[i + 1]; if (!next) return; const r = c.getBoundingClientRect(), n = next.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, 1 - (n.top - r.top) / r.height)); c.style.transform = `scale(${1 - p * 0.05})`; c.style.filter = `brightness(${1 - p * 0.1})`; }); }
stack();

// next-day cut-off in Lagos time (2pm, West Africa Time)
const cutoff = () => { const now = new Date(); const lag = new Date(now.getTime() + (now.getTimezoneOffset() + 60) * 60000);
  const mins = 14 * 60 - (lag.getHours() * 60 + lag.getMinutes());
  $('#cutoff').textContent = mins > 0 ? `Order in the next ${mins >= 60 ? `${Math.floor(mins / 60)} hr ` : ''}${mins % 60} min for delivery tomorrow.` : 'Order by 2pm tomorrow for delivery the day after.'; };
cutoff(); setInterval(cutoff, 30000);

// instagram: three looks and a brand tile
const IG = [['girl1-3.jpg','Amara Curls in Colour 30/33','50% 30%'],null,['install-Noa-4.jpg','Noa Straight in Colour 4','50% 30%'],['girl2-1.jpg','Moriah Wave in 1B','50% 30%']];
const igIcon = $('.social svg').outerHTML;
$('#igrid').innerHTML = IG.map(x => x ? `<a class="ig rv" href="https://www.instagram.com/tiaraehairco/" target="_blank" rel="noopener"><img src="${A(x[0])}" alt="${x[1]}" loading="lazy" style="object-position:${x[2]}"><span class="ig-o">${igIcon}<span>${x[1]}</span></span></a>`
  : `<a class="ig ig-brand rv" href="https://www.instagram.com/tiaraehairco/" target="_blank" rel="noopener"><img src="assets/monogram-ivory.png" alt="" class="mono"><span class="serif">@tiaraehairco</span><span class="lk iv">Follow on Instagram</span></a>`).join('');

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
