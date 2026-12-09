(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const naira = n => '₦' + Math.round(+n || 0).toLocaleString('en-GB');
const day = d => d ? new Date(d).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}) : '';
const when = d => d ? new Date(d).toLocaleString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'}) : '';
const inches = l => String(l).replace('″', ' in');
const city = c => c === 'lagos' ? 'Lagos' : 'Ibadan';
const api = async (path, body) => {
  const r = await fetch('/api/admin/' + path, body ? {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)} : {});
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && path !== 'login') { signedOut(); throw new Error(d.error || 'Please sign in'); }
  if (!r.ok) throw new Error(d.error || 'Something went wrong'); return d; };
const csv = (name, rows, cols) => { const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const blob = new Blob([[cols.join(','), ...rows.map(r => cols.map(c => q(r[c])).join(','))].join('\n')], {type: 'text/csv'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
const grow = ta => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px'; };
let view = $('#view');

// ---------- toast ----------
let tt; const toast = (msg, bad) => { const t = $('#toast'); t.textContent = msg; t.className = 'toast on' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = 'toast' + (bad ? ' bad' : ''), 2400); };
const run = async (btn, fn, ok) => { if (btn) btn.disabled = true; try { await fn(); if (ok) toast(ok); return true; } catch (e) { toast(e.message, true); return false; } finally { if (btn) btn.disabled = false; } };

// ---------- drawer ----------
const drawer = (title, body, foot) => { $('#dTitle').textContent = title; $('#dBody').innerHTML = body; $('#dFoot').innerHTML = foot || ''; $('#dFoot').hidden = !foot;
  $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); $$('#dBody textarea').forEach(grow); };
const closeDrawer = () => { $('#drawer').classList.remove('on'); $('#scrim').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); };
$('#dClose').addEventListener('click', closeDrawer); $('#scrim').addEventListener('click', closeDrawer);
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
document.addEventListener('input', e => { if (e.target.matches('textarea.input')) grow(e.target); });

// ---------- save bar: shown while a page has unsaved changes ----------
let dirty = null;
const setDirty = (on, save, discard) => { dirty = on ? {save, discard} : null; $('#savebar').classList.toggle('on', !!on); };
$('#sbSave').addEventListener('click', async e => { if (dirty) await run(e.currentTarget, dirty.save); });
$('#sbDiscard').addEventListener('click', () => { const d = dirty; setDirty(false); d && d.discard(); });
addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

// ---------- sign in and pages ----------
$('#toShop').href = location.hostname.startsWith('admin.') ? `${location.protocol}//${location.host.replace(/^admin\./, '')}/` : '/';
const signedOut = () => { $('#app').hidden = true; $('#login').hidden = false; setTimeout(() => $('#loginF input').focus(), 50); };
const signedIn = () => { $('#login').hidden = true; $('#app').hidden = false; route(); };
$('#loginF').addEventListener('submit', async e => { e.preventDefault(); const m = $('#loginMsg'), b = $('button', e.target); m.textContent = ''; b.disabled = true;
  try { await api('login', {password: e.target.password.value}); e.target.reset(); signedIn(); } catch (err) { m.textContent = err.message; } finally { b.disabled = false; } });
$('#out').addEventListener('click', async () => { await api('logout', {}).catch(() => {}); signedOut(); });
let current = 'orders';
const route = async () => {
  if (dirty && !confirm('Leave without saving your changes?')) { history.replaceState(null, '', '#' + current); return; }
  setDirty(false); closeDrawer();
  const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'orders'; current = v;
  $$('aside nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const fresh = view.cloneNode(false); view.replaceWith(fresh); view = fresh; // drops the last page's listeners
  view.innerHTML = '<div class="skel" style="width:30%;height:26px"></div><div class="skel"></div><div class="skel"></div><div class="skel" style="width:70%"></div>';
  try { await VIEWS[v](); } catch (err) { view.innerHTML = `<div class="head"><div><h1>Something went wrong</h1><p>${esc(err.message)}</p></div></div>`; }
  view.classList.add('in'); };
addEventListener('hashchange', route);
const head = (title, sub, actions) => `<div class="head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${actions ? `<div class="act">${actions}</div>` : ''}</div>`;
const pill = s => `<span class="pill ${esc(s.split(' ')[0])}">${esc(s)}</span>`;

// ---------- orders ----------
const ord = {status: '', q: ''};
const orders = async () => {
  const [s, d] = await Promise.all([api('summary'), api(`orders?status=${encodeURIComponent(ord.status)}&q=${encodeURIComponent(ord.q)}`)]);
  $('#nOrders').textContent = s.to_send || '';
  const bundles = o => o.items.reduce((n, x) => n + x.q, 0);
  view.innerHTML = head('Orders', '', '<button class="btn g" id="oCsv">Export</button>') + `
  <div class="stats"><div><b>${s.to_send}</b><span>To send</span></div><div><b>${s.on_the_way}</b><span>Out for delivery</span></div><div><b>${s.orders}</b><span>Orders in 30 days</span></div><div><b>${naira(s.revenue)}</b><span>Sales in 30 days</span></div></div>
  <div class="tools"><div class="chips">${['', ...d.statuses].map(x => `<button class="chip" data-st="${x}" aria-pressed="${x === ord.status}">${x || 'All'}</button>`).join('')}</div>
    <input class="input" id="oQ" placeholder="Search" value="${esc(ord.q)}" style="margin-left:auto"></div>
  <div class="tbl"><table><thead><tr><th>Order</th><th>Customer</th><th class="hide-s">Delivery</th><th class="num">Total</th><th>Status</th><th class="num hide-s">Placed</th></tr></thead><tbody>
  ${d.orders.map(o => `<tr class="click" data-n="${esc(o.number)}"><td><b>${esc(o.number)}</b><small>${bundles(o)} ${bundles(o) === 1 ? 'bundle' : 'bundles'}</small></td><td>${esc(o.name)}<small>${esc(o.email)}</small></td>
    <td class="hide-s">${city(o.city)}<small>${o.deliver_to === 'braider' ? 'To braider' : 'To customer'}</small></td><td class="num">${naira(o.total)}</td><td>${pill(o.status)}</td><td class="num hide-s">${day(o.created_at)}</td></tr>`).join('')}
  </tbody></table>${d.orders.length ? '' : '<div class="empty">No orders yet</div>'}</div>`;
  $$('.chip', view).forEach(c => c.addEventListener('click', () => { ord.status = c.dataset.st; orders(); }));
  let t; $('#oQ').addEventListener('input', e => { clearTimeout(t); t = setTimeout(async () => { ord.q = e.target.value; await orders(); const q = $('#oQ'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }, 350); });
  $('#oCsv').addEventListener('click', () => csv('tiarae-orders.csv', d.orders.map(o => ({...o, items: o.items.map(x => `${x.q} x ${x.name} ${x.s} ${x.l}`).join('; ')})), ['number', 'created_at', 'status', 'name', 'email', 'phone', 'address', 'area', 'city', 'deliver_to', 'items', 'subtotal', 'discount', 'code', 'delivery', 'total', 'reference', 'notes']));
  $$('tr[data-n]', view).forEach(tr => tr.addEventListener('click', () => openOrder(d.orders.find(o => o.number === tr.dataset.n), d.statuses)));
};
const openOrder = (o, statuses) => {
  drawer(o.number, `
    <dl class="dl"><dt>Status</dt><dd>${pill(o.status)}</dd><dt>Placed</dt><dd>${when(o.created_at)}</dd>
      <dt>Deliver to</dt><dd>${esc(o.name)}${o.deliver_to === 'braider' ? ' (braider)' : ''}<br>${esc(o.address)}<br>${esc(o.area)} ${city(o.city)}</dd>
      <dt>Phone</dt><dd><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></dd><dt>Email</dt><dd><a href="mailto:${esc(o.email)}">${esc(o.email)}</a></dd>
      <dt>Paystack</dt><dd>${esc(o.reference)}${o.paid_at ? `<br><span class="hint">Paid ${when(o.paid_at)}</span>` : ''}</dd></dl>
    <div class="items">${o.items.map(x => `<div><span>${x.q} × ${esc(x.name)} ${esc(x.s)} ${inches(x.l)}</span><span>${naira(x.price * x.q)}</span></div>`).join('')}
      ${o.discount ? `<div><span>Discount ${esc(o.code)}</span><span>–${naira(o.discount)}</span></div>` : ''}<div><span>Delivery</span><span>${o.delivery ? naira(o.delivery) : 'Free'}</span></div><div class="tot"><span>Total</span><span>${naira(o.total)}</span></div></div>
    <label class="f">Status<select class="input" id="dSt">${statuses.map(x => `<option${x === o.status ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
    <label class="f">Note for the team<textarea class="input" id="dNt" rows="3" placeholder="Rider name or anything else">${esc(o.notes || '')}</textarea></label>`,
    '<span></span><button class="btn g" data-close>Cancel</button><button class="btn" id="dSave">Save</button>');
  $('[data-close]').addEventListener('click', closeDrawer);
  $('#dSave').addEventListener('click', e => run(e.currentTarget, async () => { await api('order-status', {number: o.number, status: $('#dSt').value, notes: $('#dNt').value}); closeDrawer(); orders(); }, 'Order updated'));
};

// ---------- customers and subscribers ----------
const search = () => $('#q', view).addEventListener('input', e => { const q = e.target.value.toLowerCase(); $$('tr[data-s]', view).forEach(r => r.hidden = !r.dataset.s.includes(q)); });
const customers = async () => { const d = await api('customers');
  view.innerHTML = head('Customers', `${d.customers.length} ${d.customers.length === 1 ? 'account' : 'accounts'}`, '<button class="btn g" id="cCsv">Export</button>') + `
  <div class="tools"><input class="input" id="q" placeholder="Search"></div>
  <div class="tbl"><table><thead><tr><th>Name</th><th>Joined</th><th class="num">Orders</th><th class="num">Spent</th><th>Newsletter</th></tr></thead><tbody>
  ${d.customers.map(c => `<tr data-s="${esc(`${c.first} ${c.last} ${c.email}`.toLowerCase())}"><td>${esc(c.first)} ${esc(c.last)}<small>${esc(c.email)}</small></td><td>${day(c.created_at)}</td><td class="num">${c.orders}</td><td class="num">${naira(c.spent)}</td><td>${c.newsletter ? 'Yes' : '<span class="hint">No</span>'}</td></tr>`).join('')}
  </tbody></table>${d.customers.length ? '' : '<div class="empty">No accounts yet</div>'}</div>`;
  search(); $('#cCsv').addEventListener('click', () => csv('tiarae-customers.csv', d.customers, ['first', 'last', 'email', 'created_at', 'orders', 'spent', 'newsletter'])); };
const WHERE = {pop: 'Pop-up', news: 'Home page', list: 'Bundle finder', register: 'Account sign-up'};
const subscribers = async () => { const d = await api('subscribers'), live = d.subscribers.filter(s => !s.unsubscribed_at);
  view.innerHTML = head('Subscribers', `${live.length} subscribed`, '<button class="btn g" id="sCsv">Export</button>') + `
  <div class="tools"><input class="input" id="q" placeholder="Search"></div>
  <div class="tbl"><table><thead><tr><th>Email</th><th>Signed up</th><th>Where</th><th>Status</th></tr></thead><tbody>
  ${d.subscribers.map(s => `<tr data-s="${esc(s.email)}"><td>${esc(s.email)}</td><td>${day(s.created_at)}</td><td>${esc(WHERE[s.source] || s.source)}</td><td>${s.unsubscribed_at ? '<span class="hint">Unsubscribed</span>' : 'Subscribed'}</td></tr>`).join('')}
  </tbody></table>${d.subscribers.length ? '' : '<div class="empty">No subscribers yet</div>'}</div>`;
  search(); $('#sCsv').addEventListener('click', () => csv('tiarae-subscribers.csv', live, ['email', 'created_at', 'source'])); };

// ---------- reviews ----------
const starRow = n => `<span class="stars">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
const reviews = async () => { const [d, s] = await Promise.all([api('reviews'), api('settings')]), sum = s.settings.reviewSummary;
  view.innerHTML = head('Reviews', 'Shown along the bottom of the home page', '<button class="btn" id="rAdd">Add review</button>') + `
  <div class="sec"><div><h2>Headline</h2><p>Shown beside the stars</p></div><div class="grid" style="grid-template-columns:140px 140px auto;align-items:end">
    <label class="f">Rating<input class="input" id="rsR" value="${esc(sum.rating)}"></label><label class="f">Reviews<input class="input" id="rsN" type="number" value="${esc(sum.count)}"></label>
    <div><button class="btn g" id="rsSave">Save</button></div></div></div>
  <div class="tbl"><table><thead><tr><th>Stars</th><th>Review</th><th>Name</th><th>Shown</th></tr></thead><tbody>
  ${d.reviews.map(r => `<tr class="click" data-id="${r.id}"><td>${starRow(r.stars)}</td><td><div class="clip">${esc(r.body)}</div></td><td>${esc(r.name)}<small>${esc(r.place)}</small></td>
    <td><button class="sw" role="switch" aria-checked="${r.visible}" aria-label="Shown on the home page" data-vis="${r.id}"></button></td></tr>`).join('')}
  </tbody></table>${d.reviews.length ? '' : '<div class="empty">No reviews yet</div>'}</div>`;
  $('#rsSave').addEventListener('click', e => run(e.currentTarget, () => api('settings', {reviewSummary: {rating: $('#rsR').value.trim(), count: +$('#rsN').value}}), 'Headline saved'));
  $$('[data-vis]', view).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const r = d.reviews.find(x => x.id === +b.dataset.vis); r.visible = !r.visible; b.setAttribute('aria-checked', r.visible);
    run(null, () => api('review', r), r.visible ? 'Review shown' : 'Review hidden'); }));
  $$('tr[data-id]', view).forEach(tr => tr.addEventListener('click', () => editReview(d.reviews.find(x => x.id === +tr.dataset.id))));
  $('#rAdd').addEventListener('click', () => editReview({stars: 5, visible: true, sort: d.reviews.length + 1}));
};
const editReview = r => {
  drawer(r.id ? 'Edit review' : 'New review', `
    <label class="f">Review<textarea class="input" id="eB" rows="5">${esc(r.body)}</textarea></label>
    <label class="f">First name<input class="input" id="eN" value="${esc(r.name)}"></label>
    <label class="f">Place<input class="input" id="eP" value="${esc(r.place)}" placeholder="Lekki"></label>
    <label class="f">Stars<select class="input" id="eS">${[5, 4, 3, 2, 1].map(n => `<option value="${n}"${n === r.stars ? ' selected' : ''}>${'★'.repeat(n)}</option>`).join('')}</select></label>
    <label class="f">Position<input class="input" id="eO" type="number" value="${r.sort || 0}"></label>`,
    `${r.id ? '<button class="btn danger" id="eDel">Delete</button>' : '<span></span>'}<button class="btn g" data-close>Cancel</button><button class="btn" id="eSave">Save</button>`);
  $('[data-close]').addEventListener('click', closeDrawer);
  $('#eSave').addEventListener('click', e => run(e.currentTarget, async () => { await api('review', {id: r.id, body: $('#eB').value, name: $('#eN').value, place: $('#eP').value, stars: +$('#eS').value, sort: +$('#eO').value, visible: r.visible !== false}); closeDrawer(); reviews(); }, 'Review saved'));
  const del = $('#eDel'); del && del.addEventListener('click', e => { if (confirm('Delete this review?')) run(e.currentTarget, async () => { await api('review-delete', {id: r.id}); closeDrawer(); reviews(); }, 'Review deleted'); });
};

// ---------- prices, delivery, stock and codes ----------
const codeRow = (k, v) => `<div class="row"><input class="input" data-code value="${esc(k)}" placeholder="WELCOME10"><input class="input" data-pct type="number" min="1" max="90" value="${esc(v)}" placeholder="% off"><button class="x" data-rm aria-label="Remove"><svg class="i" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>`;
const prices = async () => { const {settings: s0, catalogue: c} = await api('settings'); let saved = s0;
  const draw = s => { const codes = Object.entries(s.discounts);
    view.innerHTML = head('Prices', 'Changes show on the shop once saved') + `
    <div class="sec"><div><h2>Bundles</h2><p>Price per bundle</p></div><div class="grid">${Object.entries(c).flatMap(([k, p]) => p.lens.map(l => `<label class="f">${esc(p.name)} ${inches(l)}<span class="money"><input class="input" type="number" min="0" data-price="${k}|${l}" value="${(s.prices[k] || {})[l] || ''}"></span></label>`)).join('')}</div></div>
    <div class="sec"><div><h2>Delivery</h2><p>Fees charged at checkout</p></div><div class="grid">
      <label class="f">Lagos<span class="money"><input class="input" type="number" min="0" id="feeL" value="${s.fees.lagos}"></span></label>
      <label class="f">Ibadan<span class="money"><input class="input" type="number" min="0" id="feeI" value="${s.fees.ibadan}"></span></label>
      <label class="f">Free in Lagos over<span class="money"><input class="input" type="number" min="0" id="free" value="${s.free}"></span></label></div></div>
    <div class="sec"><div><h2>Sold out</h2><p>Tap a shade to mark it sold out</p></div><div>${Object.entries(c).map(([k, p]) => `<p class="hint">${esc(p.name)}</p><div class="toggles">${p.shades.map(sh => `<button class="toggle" data-so="${k}|${sh}" aria-pressed="${s.soldOut.includes(`${k}|${sh}`)}">${esc(sh)}</button>`).join('')}</div>`).join('')}</div></div>
    <div class="sec"><div><h2>Discount codes</h2><p>Entered at checkout</p></div><div class="codes">
      <div id="codeRows">${codes.map(([k, v]) => codeRow(k, v)).join('')}</div><button class="btn g sm" data-add>Add code</button>
      <label class="f" style="margin-top:24px;max-width:320px">Sign-up code<select class="input" id="wcode"><option value="">None</option>${codes.map(([k]) => `<option${k === s.welcomeCode ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
      <p class="hint" style="margin-top:6px">Shown to new newsletter subscribers</p></div></div>`; };
  const read = () => { const p = {}; $$('[data-price]', view).forEach(i => { const [k, l] = i.dataset.price.split('|'); (p[k] = p[k] || {})[l] = Math.max(0, Math.round(+i.value)); });
    const discounts = {}; $$('.codes .row', view).forEach(r => { const code = $('[data-code]', r).value.trim().toUpperCase(); if (code) discounts[code] = Math.round(+$('[data-pct]', r).value); });
    return {prices: p, discounts, welcomeCode: $('#wcode').value, fees: {lagos: Math.round(+$('#feeL').value), ibadan: Math.round(+$('#feeI').value)}, free: Math.round(+$('#free').value), soldOut: $$('[data-so][aria-pressed=true]', view).map(b => b.dataset.so)}; };
  const save = async () => { const v = read();
    if (Object.values(v.prices).some(p => Object.values(p).some(x => !x))) throw new Error('Every bundle needs a price');
    for (const [k, n] of Object.entries(v.discounts)) if (!(n > 0 && n <= 90)) throw new Error(`Check the percentage for ${k}`);
    if (v.welcomeCode && !v.discounts[v.welcomeCode]) v.welcomeCode = '';
    await api('settings', v); saved = {...saved, ...v}; setDirty(false); draw(saved); toast('Prices saved'); };
  const changed = () => setDirty(true, save, () => draw(saved));
  view.addEventListener('input', changed);
  view.addEventListener('click', e => { const t = e.target;
    const so = t.closest('[data-so]'); if (so) { so.setAttribute('aria-pressed', so.getAttribute('aria-pressed') !== 'true'); changed(); }
    if (t.closest('[data-rm]')) { t.closest('.row').remove(); changed(); }
    if (t.closest('[data-add]')) { $('#codeRows').insertAdjacentHTML('beforeend', codeRow('', '')); $('#codeRows .row:last-child input').focus(); changed(); } });
  draw(s0);
};

// ---------- website copy and emails ----------
// /copy.json lists every piece of wording on the site, page by page. Changes are saved as {page: {original: new wording}}.
let copyPg = 'index';
const copyTab = async () => { const [{settings: s, emailDefaults: ed}, man] = await Promise.all([api('settings'), fetch('/copy.json', {cache: 'no-store'}).then(r => r.json())]);
  const clone = o => JSON.parse(JSON.stringify(o || {}));
  let copy = clone(s.copy), emails = clone(s.emails);
  const pages = man.pages, count = id => Object.keys(copy[id] || {}).length;
  view.innerHTML = head('Website copy', 'Edit any wording on the site') + '<div class="copy"><div class="pages" id="cPages"></div><div class="fields" id="cList"></div></div>';
  const list = $('#cList', view);
  const nav = () => { $('#cPages', view).innerHTML = pages.map(g => [g.id, g.id === 'all' ? 'Every page' : g.name]).concat([['emails', 'Emails']])
    .map(([id, n]) => `<button data-pg="${id}" aria-current="${id === copyPg}">${esc(n)}${id !== 'emails' && count(id) ? `<span class="n">${count(id)}</span>` : ''}</button>`).join(''); };
  const draw = () => { nav();
    if (copyPg === 'emails') list.innerHTML = Object.entries(ed).map(([k, d]) => { const w = emails[k] || {};
      return `<div class="mail" data-e="${k}"><h3>${k === 'welcome' ? 'Welcome' : 'Newsletter'}</h3><p class="hint">${k === 'welcome' ? 'Sent when someone creates an account' : 'Sent when someone joins the mailing list'}</p>
        <label class="f">Subject<input class="input" data-f="subject" value="${esc(w.subject || d.subject)}"></label>
        <label class="f">Message<textarea class="input" data-f="body">${esc(w.body || d.body)}</textarea></label>
        <p class="hint" style="margin-top:8px">{first name} becomes the customer's first name. <button class="link" data-er="${k}">Restore original</button></p></div>`; }).join('');
    else { const g = pages.find(x => x.id === copyPg), mine = copy[copyPg] || {};
      list.innerHTML = `<input class="input q" id="cQ" placeholder="Search ${esc(g.id === 'all' ? 'every page' : g.name)}">` + g.items.map(t => { const ch = t in mine;
        return `<div class="fld${ch ? ' ch' : ''}" data-s="${esc(t.toLowerCase())}"><textarea class="input" rows="1" data-o="${esc(t)}">${esc(ch ? mine[t] : t)}</textarea>
          <div class="was"${ch ? '' : ' hidden'}>Was: ${esc(t)} <button class="link" data-r>Restore</button></div></div>`; }).join('');
      $('#cQ', list).addEventListener('input', e => { const q = e.target.value.toLowerCase(); $$('.fld', list).forEach(f => f.hidden = !(f.dataset.s.includes(q) || $('textarea', f).value.toLowerCase().includes(q))); }); }
    $$('textarea', list).forEach(grow); };
  const save = async () => { for (const k of Object.keys(emails)) { const d = ed[k], w = emails[k]; if (w.subject.trim() === d.subject && w.body.trim() === d.body) delete emails[k]; }
    await api('settings', {copy, emails}); s.copy = clone(copy); s.emails = clone(emails); setDirty(false); toast('Copy saved'); };
  const changed = () => setDirty(true, save, () => { copy = clone(s.copy); emails = clone(s.emails); draw(); });
  draw();
  $('#cPages', view).addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (!b) return; copyPg = b.dataset.pg; draw(); scrollTo({top: 0, behavior: 'smooth'}); });
  list.addEventListener('input', e => { const ta = e.target;
    if (ta.dataset.o != null) { const o = ta.dataset.o, v = ta.value.replace(/\s*\n\s*/g, ' '), m = copy[copyPg] = copy[copyPg] || {};
      if (v === o) delete m[o]; else m[o] = v; const f = ta.closest('.fld'); f.classList.toggle('ch', v !== o); $('.was', f).hidden = v === o; nav(); changed(); return; }
    const c = ta.closest('[data-e]'); if (c) { emails[c.dataset.e] = {subject: $('[data-f=subject]', c).value, body: $('[data-f=body]', c).value}; changed(); } });
  list.addEventListener('click', e => {
    if (e.target.closest('[data-r]')) { const ta = $('textarea', e.target.closest('.fld')); ta.value = ta.dataset.o; ta.dispatchEvent(new Event('input', {bubbles: true})); grow(ta); }
    const er = e.target.closest('[data-er]'); if (er) { delete emails[er.dataset.er]; draw(); changed(); } });
};

// ---------- setup: TIARAE's own accounts ----------
const SERVICES = {
  paystack: {name: 'Paystack', what: 'Takes payments at checkout', link: 'https://dashboard.paystack.com/#/settings/developers',
    steps: ['Sign in to Paystack and open <b>Settings</b> then <b>API Keys & Webhooks</b>', 'Copy the public key and the secret key into the boxes above', 'Copy the webhook link into Paystack\'s <b>Live Webhook URL</b> box and save', 'Test keys take trial payments and live keys take real ones'],
    fields: [['paystackPublic', 'Public key', 'pk_live_…'], ['paystackSecret', 'Secret key', 'sk_live_…']]},
  resend: {name: 'Resend', what: 'Sends order and account emails', link: 'https://resend.com/domains',
    steps: ['Create a Resend account', 'Under <b>Domains</b> add the shop\'s domain and copy the records Resend shows into the domain\'s DNS', 'Wait until the domain shows <b>Verified</b>', 'Under <b>API Keys</b> create a key with sending access and paste it above', 'Enter the address emails come from'],
    fields: [['resendKey', 'API key', 're_…'], ['emailFrom', 'Send from', 'TIARAEHAIR <hello@tiaraehair.com>']]},
  loops: {name: 'Loops', what: 'Mailing list for newsletters', link: 'https://app.loops.so/settings?page=api',
    steps: ['Create a Loops account', 'Open <b>Settings</b> then <b>API</b> and generate a key', 'Paste it above and save', 'New subscribers now go to Loops and newsletters are sent from there'],
    fields: [['loopsKey', 'API key', 'Paste the key']]},
};
const setup = async () => { const d = await api('setup');
  const state = (ok, txt) => ok === null ? '<span class="state">Not connected</span>' : ok ? `<span class="state on">${txt}</span>` : '<span class="state bad">Check the keys</span>';
  const card = (id, sv) => { const m = SERVICES[id];
    const note = id === 'paystack' ? (sv.mode === 'live' ? 'Live' : 'Test mode') : id === 'resend' && sv.domain ? `${esc(sv.domain.name)}${sv.domain.verified === false ? ' not verified' : ''}` : id === 'loops' ? esc(sv.team) : '';
    const fs = m.fields.map(([k]) => sv.fields[k]);
    return `<div class="card" data-svc="${id}"><div class="top"><div><h3>${m.name}</h3><p>${m.what}</p></div>${state(sv.ok, `Connected${note ? ' · ' + note : ''}`)}</div>
      <div class="grid">${m.fields.map(([k, label, ph]) => { const f = sv.fields[k];
        return `<label class="f">${label}<input class="input" data-k="${k}" ${k === 'emailFrom' || k === 'paystackPublic' ? '' : 'type="password" autocomplete="off"'} placeholder="${esc(f.set ? f.hint : ph)}"${f.env ? ' disabled title="Set in Vercel"' : ''}></label>`; }).join('')}</div>
      ${id === 'paystack' ? `<div class="copyrow"><input class="input" readonly value="${esc(d.webhook)}"><button class="btn g" data-copy="${esc(d.webhook)}">Copy webhook link</button></div>` : ''}
      <div class="foot"><button class="btn" data-save>Save</button>${fs.some(f => f.set && !f.env) ? '<button class="btn g" data-remove>Disconnect</button>' : ''}
        ${id === 'loops' && sv.ok ? '<button class="btn g" data-sync>Send current subscribers</button>' : ''}<a class="link" href="${m.link}" target="_blank" rel="noopener" style="margin-left:auto">Open ${m.name}</a></div>
      <details><summary>How to connect</summary><ol>${m.steps.map(x => `<li>${x}</li>`).join('')}</ol></details></div>`; };
  view.innerHTML = head('Setup', 'Connect TIARAE\'s own accounts. Keys are stored encrypted.') + `
    <div class="card"><div class="top"><div><h3>Database</h3><p>Stores orders and accounts</p></div>${d.database ? '<span class="state on">Connected</span>' : '<span class="state">Not connected</span>'}</div>
      ${d.database ? '' : '<p class="hint" style="margin-top:12px">The website manager connects this in Vercel. Keys can be saved once it is connected.</p>'}</div>
    ${Object.entries(d.services).map(([id, sv]) => card(id, sv)).join('')}`;
  $$('[data-svc]', view).forEach(c => { const id = c.dataset.svc, name = SERVICES[id].name;
    $('[data-save]', c).addEventListener('click', e => { const set = {}; $$('[data-k]', c).forEach(i => { if (i.value.trim()) set[i.dataset.k] = i.value.trim(); });
      if (!Object.keys(set).length) return toast('Paste a key first', true);
      run(e.currentTarget, async () => { await api('setup', {set}); await setup(); }, `${name} saved`); });
    const rm = $('[data-remove]', c); rm && rm.addEventListener('click', e => { if (confirm(`Disconnect ${name}?`)) run(e.currentTarget, async () => { await api('setup', {remove: SERVICES[id].fields.map(f => f[0])}); await setup(); }, `${name} disconnected`); });
    const cp = $('[data-copy]', c); cp && cp.addEventListener('click', () => navigator.clipboard.writeText(cp.dataset.copy).then(() => toast('Copied'), () => toast('Copy failed', true)));
    const sy = $('[data-sync]', c); sy && sy.addEventListener('click', e => run(e.currentTarget, async () => { let from = 0, total = 1;
      while (from < total) { const r = await api('loops-sync', {from}); total = r.total; if (r.done === from) break; from = r.done; sy.textContent = `Sending ${from} of ${total}`; }
      sy.textContent = 'Send current subscribers'; }, 'Subscribers sent to Loops'));
  });
};

const VIEWS = {orders, customers, subscribers, reviews, prices, copy: copyTab, setup};
fetch('/api/admin/summary').then(r => r.ok ? signedIn() : signedOut()).catch(signedOut);
})();
