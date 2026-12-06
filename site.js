(() => {
const A = n => `assets/${n}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SWC = {Black:'#17120f','1B':'#1d1714','4':'#3b2519','27':'#b47b45','30':'#8b5029','33':'#5b2a1c','613':'#e5d1a0','350':'#a6432a',Burgundy:'#56152a'};
const swBg = c => { const [a, b] = c.split('/'); return {a:SWC[a], b:b ? SWC[b] : null}; };
const dot = c => { const {a, b} = swBg(c); return `<span class="dot" style="background:${a}">${b ? `<b style="background:${b}"></b>` : ''}</span>`; };
const shadeName = s => /^\d/.test(s) && s !== '1B' ? `Colour ${s}` : s;

// Colour words for search (placeholders for TIARAE to confirm)
const WORDS = {Black:'black jet','1B':'black off-black natural','4':'brown dark brown chocolate','27':'blonde honey light brown caramel','30':'brown auburn copper','33':'auburn red dark brown','613':'blonde light platinum','30/33':'brown auburn red','27/613':'blonde honey','27/30':'brown blonde caramel','30/350':'red copper ginger','Burgundy':'burgundy red wine'};

const P = {
  amara:{name:'Amara Curls',price:'From ₦7,500',len:'12″ and 24″',lens:['12″','24″'],line:'Soft, bouncy curls',best:'Boho and French curls',img:'amara-b2.jpg',life:'amara-cam.jpg',
    shades:['Black','30/33','33','27/613','30','27/30','4'],imgs:['amara-b4.jpg','amara-b2.jpg','amara-b7.jpg','amara-b1.jpg','amara-b5.jpg','amara-b3.jpg','amara-b6.jpg'],
    blurb:'Defined curls with plenty of volume, in 12 and 24 inch lengths from ₦7,500.'},
  noa:{name:'Noa Straight',price:'₦14,500',len:'28″',lens:['28″'],line:'Sleek and polished',best:'Knotless and straight-backs',img:'noa-b4.jpg',life:'install-Noa-2.jpg',
    shades:['Black','27','30','4','33','Burgundy'],imgs:['noa-b2.jpg','noa-b5.jpg','noa-b4.jpg','noa-b3.jpg','noa-b1.jpg','noa-b6.jpg'],
    blurb:'Sleek straight hair in our longest length of 28 inches for ₦14,500.'},
  moriah:{name:'Moriah Wave',price:'₦16,500',len:'26″',lens:['26″'],line:'Full, easy movement',best:'Goddess and boho waves',img:'moriah-b3.jpg',life:'moriah-cam.jpg',
    shades:['1B','33','613','30','30/350'],imgs:['moriah-b2.jpg','moriah-b1.jpg','moriah-b5.jpg','moriah-b3.jpg','moriah-b6.jpg'],
    blurb:'A soft body wave at 26 inches with a loose and flowing finish for ₦16,500.'}
};
const SH = []; for (const k in P) P[k].shades.forEach((s, i) => SH.push({k, s, img:P[k].imgs[i]}));
const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 19.5s-7-4.4-7-9.6A4 4 0 0 1 12 7.7a4 4 0 0 1 7 2.2c0 5.2-7 9.6-7 9.6z"/></svg>';

const shadeCard = (x) => { const p = P[x.k]; return `<article class="card">
  <div class="ph"><img class="prod" src="${A(x.img)}" alt="${p.name} bundle in ${shadeName(x.s)}" loading="lazy"><img class="alt" src="${A(p.life)}" alt="" loading="lazy">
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

// hero load sequence
const startHero = () => requestAnimationFrame(() => document.body.classList.add('loaded'));
const first = $('.panel img'); first.complete ? startHero() : (first.onload = startHero, setTimeout(startHero, 1200));

// collection
$('#collection').innerHTML = ['amara','noa','moriah'].map(k => { const p = P[k]; return `<article class="col-card rv">
  <a class="ph" href="wireframes/#shop-c"><img src="${A(p.life)}" alt="${p.name} installed" loading="lazy" style="object-position:50% 30%"><img class="alt" src="${A(p.img)}" alt="" loading="lazy" style="object-fit:contain;mix-blend-mode:multiply;padding:10%;background:var(--tint)"></a>
  <h3>${p.name}</h3><p>${p.blurb}</p><a class="lk" href="wireframes/#shop-c">Shop ${p.name}</a></article>`; }).join('');

// compare band
$('#compare').innerHTML = ['amara','noa','moriah'].map(k => { const p = P[k]; return `<div class="rv"><div class="ph"><img class="prod" src="${A(p.img)}" alt="${p.name} bundle" loading="lazy"></div>
  <h3>${p.name}</h3><div class="line">${p.line}</div>
  <dl><div><dt>Best for</dt><dd>${p.best}</dd></div><div><dt>Lengths</dt><dd>${p.len}</dd></div><div><dt>Shades</dt><dd>${p.shades.length} shades</dd></div><div><dt>Price</dt><dd>${p.price}</dd></div></dl>
  <a class="btn iv w" href="wireframes/#pdp-a">Shop ${p.name}</a></div>`; }).join('');

// best sellers
$('#best').innerHTML = [1, 16, 7, 4, 13, 9, 3, 15].map(i => shadeCard(SH[i])).join('');
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const t = $('#' + b.dataset.scroll); t.scrollBy({left:(t.clientWidth / 4 + 6) * +b.dataset.dir, behavior:'smooth'}); }));

// spotlight
const mor = P.moriah; let cur = 3;
$('#spotSw').innerHTML = mor.shades.map((s, i) => { const {a, b} = swBg(s); return `<button class="sw" role="radio" aria-checked="${i === cur}" aria-label="${shadeName(s)}" data-i="${i}" style="background:${a}">${b ? `<b style="background:${b}"></b>` : ''}</button>`; }).join('');
$('#spotTh').innerHTML = mor.shades.map((s, i) => `<button data-i="${i}" aria-current="${i === cur}" aria-label="${shadeName(s)}"><span><img src="${A(mor.imgs[i])}" alt=""></span><em>${s}</em></button>`).join('');
const setSpot = i => { if (i === cur) return; cur = i; const img = $('#spotImg'); img.style.opacity = 0;
  setTimeout(() => { img.src = A(mor.imgs[i]); img.alt = `Moriah Wave bundle in ${shadeName(mor.shades[i])}`; img.onload = () => img.style.opacity = 1; }, 200);
  $('#spotName').textContent = shadeName(mor.shades[i]);
  $$('#spotSw .sw').forEach(b => b.setAttribute('aria-checked', +b.dataset.i === i)); $$('#spotTh button').forEach(b => b.setAttribute('aria-current', +b.dataset.i === i)); };
$$('#spotSw .sw, #spotTh button').forEach(b => b.addEventListener('click', () => setSpot(+b.dataset.i)));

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
const INS = [['girl2-1.jpg','Moriah Wave in 1B','Four bundles at 26 inches'],['amara-cam.jpg','Amara Curls in Black','Five bundles at 24 inches'],['girl1-5.jpg','Amara Curls in Colour 33','Five bundles at 24 inches'],['install-Noa-2.jpg','Noa Straight in Colour 4','Six bundles at 28 inches'],['girl3-3.jpg','Noa Straight in Black','Six bundles at 28 inches'],['moriah-cam.jpg','Moriah Wave in Colour 30','Four bundles at 26 inches']];
$('#inspo').innerHTML = INS.map(([im, t, t2]) => `<div class="it"><div class="ph"><img src="${A(im)}" alt="${t}" loading="lazy" style="object-position:50% 30%"></div><div class="t">${t}</div><div class="t2">${t2}</div><a class="lk" href="wireframes/#pdp-a">Shop the look</a></div>`).join('');

// reviews ticker
const REV = [['My braider asked where I got it. No tangling, and the curls held for six weeks.','Ada O., Lekki','Amara Curls in Colour 30/33','girl1-3.jpg'],['Exactly the shade in the photos. First time that has happened to me online.','Tolu A., Yaba','Noa Straight in Colour 4','noa-cam.jpg'],['Light on my head, and it still looked fresh at week five.','Chioma E., Ikeja','Moriah Wave in Colour 30','moriah-cam.jpg'],['Arrived the next morning, just in time for my appointment.','Bisi K., Surulere','Amara Curls in Black',''],['So easy to install that my braider finished an hour early.','Ngozi U., Ajah','Noa Straight in Black','install-Noa.jpg'],['I have reordered three times and the quality is the same every time.','Funmi B., Gbagada','Moriah Wave in 1B','']];
const rc = ([t, by, pr, im]) => `<figure class="rc"><span class="stars" aria-label="5 out of 5">★★★★★</span><p>${t}</p><figcaption class="by">${im ? `<span class="ph"><img src="${A(im)}" alt="" loading="lazy"></span>` : ''}<span><b>${by}</b><span>${pr}</span></span></figcaption></figure>`;
$('#ticker').innerHTML = REV.map(rc).join('') + REV.map(rc).join('').replaceAll('<figure class="rc"', '<figure class="rc" aria-hidden="true"');

// the TIARAE standard: stacked sticky cards
const STD = [['Worth the sit','The hair should be worth every hour in the chair.','girl3-3.jpg','50% 30%'],['Nothing lost on the way','The shade you choose on screen is the shade that arrives.','install-Noa-4.jpg','50% 35%'],['Priced to come back','Fair prices and the same hair with every order.','girl2-1.jpg','50% 30%']];
$('#std').innerHTML = STD.map(([h, t, im, pos], i) => `<article class="scard" style="top:${160 + i * 20}px"><img src="${A(im)}" alt="" loading="lazy" style="object-position:${pos}"><div class="lab"><h3>${h}</h3><p>${t}</p></div></article>`).join('');
const cards = $$('.scard');
function stack() { if (reduce || innerWidth < 1000) return; cards.forEach((c, i) => { const next = cards[i + 1]; const r = c.getBoundingClientRect();
  const img = $('img', c); img.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.06}px)`;
  if (!next) return; const n = next.getBoundingClientRect(); const p = Math.min(1, Math.max(0, 1 - (n.top - r.top) / r.height));
  c.style.transform = `scale(${1 - p * 0.05})`; c.style.filter = `brightness(${1 - p * 0.12})`; }); }
stack();

// instagram
$('#igrid').innerHTML = ['girl2-1.jpg','girl1-5.jpg','girl3-3.jpg','amara-cam.jpg','girl4-5.jpg','install-Noa-4.jpg'].map(im => `<a class="ph" href="https://www.instagram.com/tiaraehairco/" target="_blank" rel="noopener" aria-label="Open @tiaraehairco on Instagram"><img src="${A(im)}" alt="" loading="lazy" style="object-position:50% 30%"></a>`).join('');

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach((el, i) => { el.style.transitionDelay = (el.parentElement.children.length > 1 ? [...el.parentElement.children].indexOf(el) % 4 * 90 : 0) + 'ms'; io.observe(el); });

// wishlist, bag and toast
let wish = 0, bag = 0, tt;
const toast = (img, t, s, link, href) => { const el = $('#toast'); $('#toastImg').src = A(img); $('#toastT').textContent = t; $('#toastS').textContent = s; $('#toastL').textContent = link; $('#toastL').href = href;
  hdr.classList.remove('up'); el.hidden = false; requestAnimationFrame(() => el.classList.add('in')); clearTimeout(tt); tt = setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.hidden = true, 400); }, 3200); };
const setCount = (id, n) => { const c = $(id); c.textContent = n; c.hidden = !n; };
document.addEventListener('click', e => {
  const h = e.target.closest('[data-wish]'); if (h) { e.preventDefault(); const on = h.getAttribute('aria-pressed') !== 'true'; h.setAttribute('aria-pressed', on); wish += on ? 1 : -1; setCount('#wishCount', wish);
    if (on) { const [k, s, img] = h.dataset.wish.split('|'); toast(img, 'Saved to your wishlist', `${P[k].name} in ${shadeName(s)}`, `View wishlist (${wish})`, 'wireframes/#acct-wish'); } return; }
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); const [k, s, img, l] = a.dataset.add.split('|'); bag += 1; setCount('#bagCount', bag); toast(img, 'Added to your bag', `${P[k].name} in ${shadeName(s)} at ${l.replace('″', ' inches')}`, 'View bag', 'wireframes/#pdp-bag'); }
});

// modals
let open = null, opener = null;
const show = id => { if (open) hide(true); opener = document.activeElement; const m = $('#m-' + id); open = m; document.body.classList.add('lock'); lenis && lenis.stop();
  if (id !== 'search') { const s = $('#scrim'); s.hidden = false; requestAnimationFrame(() => s.classList.add('in')); }
  m.hidden = false; requestAnimationFrame(() => m.classList.add('in')); setTimeout(() => { const f = $('input, button:not(.x)', m); f && f.focus({preventScroll:true}); }, 60); };
const hide = quick => { if (!open) return; const m = open; open = null; m.classList.remove('in'); $('#scrim').classList.remove('in'); document.body.classList.remove('lock'); lenis && lenis.start();
  setTimeout(() => { m.hidden = true; if (!open) $('#scrim').hidden = true; }, quick ? 0 : 400); opener && opener.focus && opener.focus({preventScroll:true}); };
$$('[data-open]').forEach(b => b.addEventListener('click', () => show(b.dataset.open)));
$$('[data-close]').forEach(b => b.addEventListener('click', () => hide()));
$('#scrim').addEventListener('click', () => hide());
addEventListener('keydown', e => { if (e.key === 'Escape') hide(); if (e.key === 'Tab' && open) { const f = $$('button, input, a[href]', open).filter(x => !x.closest('[hidden]')); if (!f.length) return; const [a, z] = [f[0], f[f.length - 1]]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });

// newsletter pop-up: 6 s into the first visit, or on exit intent; once per session here (30 days on the live site)
const seen = () => sessionStorage.getItem('tiaraeNews');
const popNews = () => { if (seen() || open) return; sessionStorage.setItem('tiaraeNews', 1); show('news'); };
setTimeout(popNews, 6000);
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8) popNews(); });

// forms (prototype only: nothing is sent)
$$('form[data-form]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.hidden = true; const ok = f.parentElement.querySelector('.ok'); if (ok) ok.hidden = false; }));

// bundle finder (counts are placeholders for TIARAE to confirm)
const STY = ['Boho knotless','French curls','Knotless','Straight-back','Goddess braids'], LEN = ['Shoulder','Mid-back','Waist','Bum'];
const BASE = {Shoulder:3, 'Mid-back':4, Waist:5, Bum:6}, ADJ = {'Boho knotless':0, 'French curls':0, Knotless:1, 'Straight-back':-1, 'Goddess braids':0};
const PRICE = {amara:{short:7500, long:9000}, noa:28, moriah:26};
const F = {style:'Boho knotless', len:'Waist', tex:'amara'};
$('[data-g=style]').innerHTML = STY.map(x => `<button class="chip" aria-pressed="${x === F.style}" data-v="${x}">${x}</button>`).join('');
$('[data-g=len]').innerHTML = LEN.map(x => `<button class="chip" aria-pressed="${x === F.len}" data-v="${x}">${x}</button>`).join('');
$('[data-g=tex]').innerHTML = Object.keys(P).map(k => `<button class="tex" aria-pressed="${k === F.tex}" data-v="${k}"><span><img src="${A(P[k].img)}" alt=""></span>${P[k].name}</button>`).join('');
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
  $('#rLine').textContent = `${p.name} at ${inches} inches for ₦${(n * each).toLocaleString('en-GB')}`;
  $('#rSw').innerHTML = p.shades.map((s, i) => { const {a, b} = swBg(s); return `<button class="sw" role="radio" aria-checked="${i === fsh}" aria-label="${shadeName(s)}" data-i="${i}" style="background:${a}">${b ? `<b style="background:${b}"></b>` : ''}</button>`; }).join('');
  $('#rAdd').textContent = `Add all ${n} to bag`; $('#rAdd').dataset.n = n; };
$('#rSw').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; fsh = +b.dataset.i; result(); });
$('#fGo').addEventListener('click', () => { result(); $('#fs1').hidden = true; $('#fs2').hidden = false; $('#fBack').focus(); });
$('#fBack').addEventListener('click', () => { $('#fs2').hidden = true; $('#fs1').hidden = false; });
$('#rAdd').addEventListener('click', () => { const p = P[F.tex]; bag += +$('#rAdd').dataset.n; setCount('#bagCount', bag); hide(); setTimeout(() => toast(p.imgs[fsh], 'Added to your bag', `${$('#rAdd').dataset.n} bundles of ${p.name} in ${shadeName(p.shades[fsh])}`, 'View bag', 'wireframes/#pdp-bag'), 300); setTimeout(() => { $('#fs2').hidden = true; $('#fs1').hidden = false; }, 500); });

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
