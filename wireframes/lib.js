const A = n => `../assets/${n}`;
const ICONS = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',
  user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/>',
  heart:'<path d="M12 19.5s-7-4.4-7-9.6A4 4 0 0 1 12 7.7a4 4 0 0 1 7 2.2c0 5.2-7 9.6-7 9.6z"/>',
  bag:'<path d="M3.5 4.5h2.2l2.1 10.2h10.4l1.8-7.2H7"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  menu:'<path d="M4 8h16M4 16h16"/>', close:'<path d="M6 6l12 12M18 6L6 18"/>',
  down:'<path d="M7 10l5 5 5-5"/>', up:'<path d="M7 14l5-5 5 5"/>', right:'<path d="M10 7l5 5-5 5"/>', left:'<path d="M14 7l-5 5 5 5"/>',
  plus:'<path d="M12 6v12M6 12h12"/>', minus:'<path d="M6 12h12"/>',
  ig:'<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".5"/>',
  filter:'<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
  truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/>',
  lock:'<rect x="5.5" y="11" width="13" height="9" rx="1"/><path d="M8.5 11V8.5a3.5 3.5 0 0 1 7 0V11"/>',
  check:'<path d="M5.5 12.5l4 4 9-9"/>', wa:'<path d="M5 19l1.1-3.6A7.5 7.5 0 1 1 9 18.2z"/><path d="M9.3 9.2c.2 1.9 1.8 3.6 3.8 4.2l.9-.9 1.6.7-.3 1.3c-3 .2-6.2-2.8-6.4-5.8l1.2-.4.8 1.5z"/>', chat:'<path d="M4.5 5.5h15v10h-9l-4.5 3.5v-3.5h-1.5z"/>',
  gift:'<rect x="4.5" y="9" width="15" height="11"/><path d="M4 9h16M12 9v11M12 9c-1.5-3.5-5.5-3.5-5.5-1S12 9 12 9zm0 0c1.5-3.5 5.5-3.5 5.5-1S12 9 12 9z"/>',
  mail:'<rect x="4" y="6" width="16" height="12"/><path d="M4 7l8 6 8-6"/>', clock:'<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4l2.5 2"/>',
  pause:'<path d="M10 8v8M14 8v8"/>', play:'<path d="M10 8l6 4-6 4z" fill="#584738" stroke="none"/>', sound:'<path d="M5 10h3l4-3v10l-4-3H5z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/>',
  drop:'<path d="M12 4s-5.5 6-5.5 9.5a5.5 5.5 0 0 0 11 0C17.5 10 12 4 12 4z"/>', moon:'<path d="M17.5 14.5A6.5 6.5 0 0 1 9.5 6.5a6.5 6.5 0 1 0 8 8z"/>', spark:'<path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2"/>'
};
const ic = (n, s = 20, col) => `<svg class="ic" viewBox="0 0 24 24" style="width:${s}px;height:${s}px${col ? `;stroke:${col}` : ''}">${ICONS[n]}</svg>`;
const star = (s = 12, fill = true) => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="${fill ? '#584738' : 'none'}" stroke="#584738" stroke-width="1"/></svg>`;
const stars = (s = 12, n = 5) => `<span class="stars">${[0,1,2,3,4].map(i => star(s, i < n)).join('')}</span>`;

const SWC = {Black:'#17120f','1B':'#1d1714','4':'#3b2519','27':'#b47b45','30':'#8b5029','33':'#5b2a1c','613':'#e5d1a0','350':'#a6432a',Burgundy:'#56152a'};
const sw = (c, cls = '', s = 18) => { const p = c.split('/'); return `<span class="sw ${cls}" data-shade="${c}" style="background:${SWC[p[0]]};width:${s}px;height:${s}px">${p[1] ? `<b style="background:${SWC[p[1]]}"></b>` : ''}</span>`; };
const swRow = (list, max = 5, s = 16, sel = -1, out = []) => `<div class="row ac" style="gap:${s > 20 ? 14 : 8}px">${list.slice(0, max).map((c, i) => sw(c, (i === sel ? 'sel ' : '') + (out.includes(i) ? 'out' : ''), s)).join('')}${list.length > max ? `<span class="xs muted">+${list.length - max}</span>` : ''}</div>`;

const P = {
  amara:{k:'amara',name:'Amara Curls',tex:'Curls',price:'From ₦7,500',p:'₦7,500',len:'12″ and 24″',lens:['12″','24″'],line:'Soft, bouncy curls',img:'amara-b2.jpg',life:'girl4-5.jpg',life2:'girl1-3.jpg',
    shades:['Black','30/33','33','27/613','30','27/30','4'],imgs:['amara-b4.jpg','amara-b2.jpg','amara-b7.jpg','amara-b1.jpg','amara-b5.jpg','amara-b3.jpg','amara-b6.jpg'],rate:'4.9',rev:128,
    desc:'Full, defined curls with plenty of volume. Choose 12″ for a shorter, neater curl or 24″ for a longer, fuller look. Great for boho and French curl styles.'},
  noa:{k:'noa',name:'Noa Straight',tex:'Straight',price:'₦14,500',p:'₦14,500',len:'28″',lens:['28″'],line:'Sleek and polished',img:'noa-b4.jpg',life:'install-Noa-1.jpg',life2:'install-Noa-2.jpg',
    shades:['Black','27','30','4','33','Burgundy'],imgs:['noa-b2.jpg','noa-b5.jpg','noa-b4.jpg','noa-b3.jpg','noa-b1.jpg','noa-b6.jpg'],rate:'4.8',rev:94,
    desc:'Smooth, straight hair for clean, neat braids. At 28″ it is our longest bundle, so there is plenty to work with. Great for knotless and straight-back styles.'},
  moriah:{k:'moriah',name:'Moriah Wave',tex:'Wave',price:'₦16,500',p:'₦16,500',len:'26″',lens:['26″'],line:'Full, easy movement',img:'moriah-b3.jpg',life:'clean-Moriah-2.jpg',life2:'install-Moriah.jpg',
    shades:['1B','33','613','30','30/350'],imgs:['moriah-b2.jpg','moriah-b1.jpg','moriah-b5.jpg','moriah-b3.jpg','moriah-b6.jpg'],rate:'5.0',rev:61,
    desc:'A soft body wave with a full look and a loose, flowing finish. At 26″ it gives braids movement without looking messy.'}
};
const SHADES = [];
for (const k of ['amara','noa','moriah']) P[k].shades.forEach((s, i) => SHADES.push({k, s, img:P[k].imgs[i]}));
const INSPO = ['girl2-3.jpg','girl1-5.jpg','girl3-5.jpg','clean-Moriah-4.jpg'];

const barTxt = ['Free delivery in Lagos on orders over ₦30,000','Nationwide delivery in 2–5 working days'];
const bar = (t = barTxt) => `<div class="bar" style="gap:64px">${t.map(x => `<span>${x}</span>`).join('')}</div>`;
const logo = (h = 30, v = 'cocoa') => `<img src="${A('wordmark-' + v + '.png')}" style="height:${h}px;width:auto;object-fit:contain">`;
const mono = (h = 34, v = 'cocoa') => `<img src="${A('monogram-' + v + '.png')}" style="height:${h}px;width:auto;object-fit:contain">`;
const NAV = ['Home','Shop','About','Hair Guide','Customer Care'];
const bagIc = (n = 0) => `<span class="badge">${ic('bag')}${n ? `<i>${n}</i>` : ''}</span>`;
const hdrA = (active = 'Home', n = 0, noBar) => `${noBar ? '' : bar()}<div class="hdr"><div class="top"><div>${ic('search')}</div>${logo(30)}<div class="icons">${ic('user')}${ic('heart')}${bagIc(n)}</div></div><div class="nav">${NAV.map(x => `<span class="${x === active ? 'on' : ''}">${x}</span>`).join('')}</div></div>`;
const hdrB = (active = 'Home', n = 0) => `${bar()}<div class="hdr"><div class="top" style="padding:20px 64px"><div class="nav" style="padding:0;justify-content:flex-start;gap:32px">${ic('search')}${['Shop','Hair Guide'].map(x => `<span class="${x === active ? 'on' : ''}">${x}</span>`).join('')}</div>${mono(36)}<div class="row ac jb" style="justify-content:flex-end;gap:32px"><div class="nav" style="padding:0;gap:32px">${['About','Customer Care'].map(x => `<span class="${x === active ? 'on' : ''}">${x}</span>`).join('')}</div><div class="icons">${ic('user')}${ic('heart')}${bagIc(n)}</div></div></div></div>`;
const mhdr = (n = 0, noBar) => `${noBar ? '' : `<div class="bar" style="font-size:11px;height:32px">Free Lagos delivery over ₦30,000</div>`}<div class="mhdr"><div class="row g16">${ic('menu')}${ic('search')}</div>${logo(22)}<div class="row g16" style="justify-content:flex-end">${ic('heart')}${bagIc(n)}</div></div>`;

// product card (per texture)
const card = (k, o = {}) => { const p = P[k]; const img = o.img || p.img; const h = o.h || 400;
  return `<div class="card" style="width:${o.w || 272}px">
  <div class="ph ${o.hov ? 'hovswap hov' : 'hovswap'}" style="height:${h}px;${o.out ? 'opacity:.6' : ''}"><img class="prod" src="${A(img)}">
    <div class="heart">${o.fav ? `<svg class="ic" viewBox="0 0 24 24" style="fill:#584738">${ICONS.heart}</svg>` : ic('heart', 20)}</div>
    ${o.tag ? `<span class="tag">${o.tag}</span>` : ''}${o.out ? `<span class="tag lt">Sold out</span>` : ''}
    ${o.quick ? `<div style="position:absolute;left:12px;right:12px;bottom:12px;background:var(--ivory);padding:14px 16px"><div class="col ac g8"><span class="xs muted">Choose a length</span><div class="row g8">${p.lens.map((l, i) => `<span class="len" style="height:32px;min-width:52px;padding:0 10px;font-size:12px${i === 1 ? ';border-color:var(--cocoa)' : ''}">${l}</span>`).join('')}</div></div></div>` : ''}
  </div>
  <div style="padding-top:16px;${o.out ? 'opacity:.6' : ''}">
    <div class="row jb" style="align-items:baseline"><span class="name">${o.title || p.name}</span>${o.price !== false ? `<span class="sm">${o.priceTxt || p.price}</span>` : ''}</div>
    <div class="row jb ac" style="margin-top:6px"><span class="lbl">${o.shade ? 'Colour ' + o.shade : p.len.replace(' · ', ' and ')}</span>${o.rating !== false ? `<span class="row ac g4 xs muted">${star(11)} ${p.rate}</span>` : ''}</div>
    ${o.noSw ? '' : `<div style="margin-top:14px">${swRow(p.shades, 5, 16, o.sel ?? -1, o.outSw || [])}</div>`}
  </div>${o.out ? `<div style="margin-top:12px"><span class="lk">Notify me</span></div>` : ''}</div>`; };

// card per shade (Vinty style)
const shadeCard = (s, o = {}) => { const p = P[s.k]; return `<div class="card" style="background:#fff;border-radius:12px;padding:10px 10px 22px;box-shadow:0 1px 2px rgba(58,46,38,.05),0 12px 32px rgba(58,46,38,.07);width:${o.w || 272}px">
  <div class="ph hovswap ${o.hov ? 'hov' : ''}" style="border-radius:8px;height:${o.h || 360}px;${o.out ? 'opacity:.6' : ''}"><img class="prod" src="${A(s.img)}"><div class="heart">${ic('heart', 20)}</div>${o.tag ? `<span class="tag">${o.tag}</span>` : ''}${o.out ? `<span class="tag lt">Sold out</span>` : ''}</div>
  <div style="padding:16px 8px 0"><div class="name" style="font-size:21px">${p.name} <em>in ${/^\d/.test(s.s) && !s.s.includes('B') ? 'Colour ' + s.s : s.s}</em></div>
  <div class="row jb ac" style="margin-top:6px"><span class="sm">${p.price}</span><span class="row ac g8">${sw(s.s, '', 12)}<span class="xs muted">${p.len}</span></span></div>
  ${o.out ? `<div style="margin-top:10px"><span class="lk">Notify me</span></div>` : ''}</div></div>`; };

const PAY = ['Paystack','Flutterwave','Visa','Mastercard','Verve'];
const footA = () => `<div class="foot"><div class="row jb" style="gap:64px">
  <div style="width:340px">${logo(34, 'ivory')}<p class="sm" style="margin:24px 0 32px;opacity:.82;max-width:280px">Premium synthetic braiding hair from Lagos, delivered across Nigeria.</p><div class="row ac g24">${ic('ig', 20, '#F4F1EC')}${ic('wa', 20, '#F4F1EC')}<span class="sm" style="opacity:.82">@tiaraehairco</span></div></div>
  <div class="row" style="gap:96px">
  <div><div class="sm" style="margin-bottom:20px;opacity:.55">Shop</div><a>Shop all</a><a>Amara Curls</a><a>Noa Straight</a><a>Moriah Wave</a><a>Best sellers</a><a>Gift cards</a></div>
  <div><div class="sm" style="margin-bottom:20px;opacity:.55">Help</div><a>Customer care</a><a>FAQs</a><a>Shipping and delivery</a><a>Returns and exchanges</a><a>Instagram</a><a>WhatsApp</a></div>
  <div><div class="sm" style="margin-bottom:20px;opacity:.55">TIARAE</div><a>About</a><a>Hair guide</a><a>Instagram</a><a>My account</a></div></div></div>
  <div class="row jb ac" style="margin-top:96px;padding-top:24px;border-top:1px solid rgba(244,241,236,.18);font-size:12px"><span style="opacity:.6">© 2026 TIARAE Hair</span><span class="row" style="gap:20px;opacity:.6">${PAY.map(x => `<span>${x}</span>`).join('')}</span><span class="row g24" style="opacity:.6"><span>Privacy</span><span>Terms</span><span>Cookies</span></span></div></div>`;

const F = [];
const frame = (id, title, html, cls = '') => F.push({id, title, html, cls});
const note = (n, x, y, t, w) => `<div class="note" data-n="${n}" style="left:${x}px;top:${y}px${w ? ';max-width:' + w + 'px' : ''}">${t}</div>`;
