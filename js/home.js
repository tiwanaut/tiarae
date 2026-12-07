(() => {
const {A, $, $$, P, KEYS, url, shadeName, swBtn, stars, heartSvg, scrollHooks, reduce} = TI;

// hero: the statement settles, then the photographs open in turn and drift inside their frames
const startHero = () => requestAnimationFrame(() => document.body.classList.add('loaded'));
const first = $('.hero-ph img'); first.complete ? startHero() : (first.onload = startHero, setTimeout(startHero, 1200));
const hps = $$('.hp');
scrollHooks.push(y => { if (reduce || innerWidth < 1000 || y > innerHeight * 1.4) return; hps.forEach((h, i) => { h.firstElementChild.style.translate = `0 ${Math.min(y * [0.07, 0.04, 0.07][i], 60)}px`; }); });

// shade band: every shade once, duplicated so the loop is seamless
const bandItems = TI.SH.map(x => `<a href="${url(x.k, x.i)}">${TI.dot(x.s)}<b class="serif">${shadeName(x.s)}</b><i>${P[x.k].name}</i></a>`).join('');
$('#band').innerHTML = `<div class="band-row">${bandItems}</div><div class="band-row" aria-hidden="true">${bandItems.replace(/<a /g, '<a tabindex="-1" ')}</div>`;

// collection: one card per texture; a shade swaps the photograph
$('#collection').innerHTML = KEYS.map(k => { const p = P[k]; return `<article class="pc glow" data-k="${k}">
  <div class="ph"><a href="${url(k)}" tabindex="-1" aria-hidden="true"><img class="prod" src="${A(p.imgs[0])}" alt="" loading="lazy"></a>
    <button class="heart" aria-pressed="${TI.isWished(k, p.shades[0])}" aria-label="Save ${p.name} to wishlist" data-wish="${k}|${p.shades[0]}">${heartSvg}</button>
    <div class="quick"><span>Add to cart</span>${p.lens.map(l => `<button data-add="${k}|${p.shades[0]}|${l}">${l}</button>`).join('')}</div></div>
  <div class="pc-h"><h3 class="serif"><a href="${url(k)}">${p.name}</a></h3><span>${p.price}</span></div>
  <p class="pc-l">${p.line}, ${p.len}</p>
  <div class="pc-sw"><div role="radiogroup" aria-label="${p.name} shade">${p.shades.map((s, i) => swBtn(s, i, i === 0)).join('')}</div><span class="pc-n" aria-live="polite">${shadeName(p.shades[0])}</span></div></article>`; }).join('');
$('#collection').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; const c = b.closest('.pc'), k = c.dataset.k, p = P[k], i = +b.dataset.i, s = p.shades[i];
  $$('.sw', c).forEach(x => x.setAttribute('aria-checked', x === b)); $('.pc-n', c).textContent = shadeName(s);
  const img = $('img.prod', c); img.style.opacity = 0; img.style.scale = '.96'; setTimeout(() => { img.onload = () => { img.style.opacity = 1; img.style.scale = '1'; }; img.src = A(p.imgs[i]); }, 180);
  $$('a[href^="product.html"]', c).forEach(a => a.href = url(k, i));
  const h = $('[data-wish]', c); h.dataset.wish = `${k}|${s}`; h.setAttribute('aria-pressed', TI.isWished(k, s)); $$('[data-add]', c).forEach(x => { const l = x.dataset.add.split('|')[2]; x.dataset.add = `${k}|${s}|${l}`; }); });

// community: films and stills from different installs, captioned by style, each with the hair used
const TILES = [['f','amara','Boho knotless','amara',1,'24″'],['s','g/amara-cam.jpg','Half-up with curly ends','amara',0,'24″'],['f','moriah','Cornrow updo with curls','moriah',0,'26″'],['s','g/girl3-5.jpg','Floor-length knotless','noa',3,'28″'],['f','noa','Waist-length knotless','noa',3,'28″']];
const cap = (n, k, i, l) => `<div class="film-cap"><b>${n}</b><button class="add" data-add="${k}|${P[k].shades[i]}|${l}">Add to cart<svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button></div>`;
const films = $('#films');
films.innerHTML = TILES.map(([t, src, n, k, i, l]) => t === 'f' ? `<div class="film"><div class="ph" tabindex="0" role="button" aria-label="Play film: ${n}">
  <video src="${A('film/' + src + '.mp4')}" poster="${A('film/' + src + '.jpg')}" muted loop playsinline preload="none"></video><span class="play" aria-hidden="true"></span><div class="prog"><i></i></div></div>${cap(n, k, i, l)}</div>`
  : `<div class="still"><div class="ph"><img src="${A(src)}" alt="${n}" loading="lazy"></div>${cap(n, k, i, l)}</div>`).join('');
const fine = matchMedia('(hover: hover)').matches;
const play = f => { $$('.film', films).forEach(o => { if (o !== f) { o.classList.remove('on'); $('video', o).pause(); } }); f.classList.add('on'); $('video', f).play().catch(() => {}); };
const stop = f => { f.classList.remove('on'); $('video', f).pause(); };
$$('.film', films).forEach(f => { const v = $('video', f), ph = $('.ph', f);
  if (fine) { ph.addEventListener('mouseenter', () => play(f)); ph.addEventListener('mouseleave', () => stop(f)); }
  ph.addEventListener('click', () => { f.classList.contains('on') ? stop(f) : play(f); });
  ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.contains('on') ? stop(f) : play(f); } });
  v.addEventListener('timeupdate', () => { $('.prog i', f).style.width = (v.currentTime / v.duration * 100 || 0) + '%'; }); });
const fBar = $('#filmsBar'); const fSync = () => { const m = films.scrollWidth - films.clientWidth; const w = films.clientWidth / films.scrollWidth; fBar.style.width = w * 100 + '%'; fBar.style.marginLeft = (m ? films.scrollLeft / m : 0) * (1 - w) * 100 + '%'; };
films.addEventListener('scroll', fSync, {passive:true}); addEventListener('resize', fSync); fSync();
$$('.films-nav .arr').forEach(b => b.addEventListener('click', () => films.scrollBy({left:+b.dataset.dir * ($('.film, .still', films).offsetWidth + 20), behavior:'smooth'})));

// reviews: the words, a first name and a place (placeholders for TIARAE to replace)
const REV = [['My braider asked where I got it. No tangling at all, and the curls held for six weeks.','Ada','Lekki'],['Exactly the shade in the photos, which is the first time that has happened to me online.','Tolu','Yaba'],['Light on my head, and it still looked fresh at week five.','Chioma','Ikeja'],['It arrived the next morning, just in time for my appointment.','Bisi','Surulere'],['So easy to work with that my braider finished an hour early.','Ngozi','Ajah'],['I have reordered three times and the quality is the same every time.','Funmi','Gbagada']];
const rc = (r, hide) => `<figure class="rc glow"${hide ? ' aria-hidden="true"' : ''}>${stars()}<blockquote>${r[0]}</blockquote><figcaption><b class="serif">${r[1]}</b><span>${r[2]}</span></figcaption></figure>`;
$('#ticker').innerHTML = REV.map(r => rc(r)).join('') + REV.map(r => rc(r, 1)).join('');
})();
