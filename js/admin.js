(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const naira = n => '₦' + Math.round(+n || 0).toLocaleString('en-GB');
const when = d => d ? new Date(d).toLocaleString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'}) : '';
const api = async (path, body) => { const r = await fetch('/api/admin/' + path, body ? {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)} : {});
  const d = await r.json().catch(() => ({})); if (r.status === 401 && path !== 'login') { signedOut(); throw new Error(d.error); } if (!r.ok) throw new Error(d.error || 'Something went wrong.'); return d; };
const csv = (name, rows, cols) => { const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const blob = new Blob([[cols.join(','), ...rows.map(r => cols.map(c => q(r[c])).join(','))].join('\n')], {type: 'text/csv'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
const view = $('#view');
let tab = 'orders';

// ---------- sign in ----------
const signedOut = () => { $('#app').hidden = true; $('#login').hidden = false; };
const signedIn = () => { $('#login').hidden = true; $('#app').hidden = false; show(tab); };
$('#loginF').addEventListener('submit', async e => { e.preventDefault(); const m = $('#loginMsg'); m.textContent = 'Signing in'; m.className = 'msg';
  try { await api('login', {password: e.target.password.value}); e.target.reset(); m.textContent = ''; signedIn(); } catch (err) { m.textContent = err.message; m.className = 'msg bad'; } });
$('#out').addEventListener('click', async () => { await api('logout', {}).catch(() => {}); signedOut(); });
$$('nav [data-v]').forEach(b => b.addEventListener('click', () => { $$('nav [data-v]').forEach(x => x.setAttribute('aria-selected', x === b)); show(b.dataset.v); }));
const show = async v => { tab = v; view.innerHTML = '<p>Loading</p>'; try { await VIEWS[v](); } catch (err) { view.innerHTML = `<p class="msg bad">${esc(err.message)}</p>`; } };

// ---------- orders ----------
let ordState = {status: '', q: ''};
const orders = async () => {
  const [s, d] = await Promise.all([api('summary'), api(`orders?status=${encodeURIComponent(ordState.status)}&q=${encodeURIComponent(ordState.q)}`)]);
  view.innerHTML = `<h1>Orders</h1>
  <div class="kpis"><div class="kpi"><b>${s.to_send}</b><span>Paid, to send</span></div><div class="kpi"><b>${s.on_the_way}</b><span>Out for delivery</span></div><div class="kpi"><b>${s.orders}</b><span>Orders, last 30 days</span></div>
    <div class="kpi"><b>${naira(s.revenue)}</b><span>Sales, last 30 days</span></div><div class="kpi"><b>${s.customers}</b><span>Customer accounts</span></div><div class="kpi"><b>${s.subscribers}</b><span>Subscribers</span></div></div>
  <div class="bar"><select class="input" id="oSt"><option value="">All statuses</option>${d.statuses.map(x => `<option${x === ordState.status ? ' selected' : ''}>${x}</option>`).join('')}</select>
    <input class="input" id="oQ" placeholder="Search name, email, phone or order number" value="${esc(ordState.q)}"><button class="btn o sm" id="oCsv">Download CSV</button></div>
  <div class="tbl"><table><thead><tr><th>Order</th><th>Placed</th><th>Customer</th><th>Deliver to</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>
  ${d.orders.length ? d.orders.map(o => `<tr data-n="${esc(o.number)}" style="cursor:pointer"><td><b>${esc(o.number)}</b></td><td>${when(o.created_at)}</td><td>${esc(o.name)}<small>${esc(o.email)}</small></td>
    <td>${o.city === 'lagos' ? 'Lagos' : 'Ibadan'}<small>${o.deliver_to === 'braider' ? 'Braider' : 'Customer'}</small></td><td>${(n => `${n} ${n === 1 ? "bundle" : "bundles"}`)(o.items.reduce((n, x) => n + x.q, 0))}</td><td>${naira(o.total)}</td><td><span class="pill ${esc(o.status)}">${esc(o.status)}</span></td></tr>
    <tr class="open" data-d="${esc(o.number)}" hidden><td colspan="7"><div class="detail"><div>
      <ul>${o.items.map(x => `<li>${x.q} × ${esc(x.name)}, colour ${esc(x.s)}, ${esc(x.l.replace('″', ' inches'))} <small>${naira(x.price)} each</small></li>`).join('')}</ul>
      <p style="margin-top:10px">Subtotal ${naira(o.subtotal)}${o.discount ? ` · Discount ${esc(o.code)} –${naira(o.discount)}` : ''} · Delivery ${o.delivery ? naira(o.delivery) : 'free'} · <b>Total ${naira(o.total)}</b></p>
      <p style="margin-top:10px"><b>${esc(o.name)}</b>, ${esc(o.phone)}<br>${esc(o.address)}, ${esc(o.area)}, ${o.city === 'lagos' ? 'Lagos' : 'Ibadan'}</p>
      <p><small>Paystack reference ${esc(o.reference)}${o.paid_at ? ` · paid ${when(o.paid_at)}` : ''}</small></p></div>
      <div class="acts"><label>Status<select class="input" data-st>${d.statuses.map(x => `<option${x === o.status ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
      <label>Internal note<textarea class="input" data-nt placeholder="For example, the rider's name">${esc(o.notes || '')}</textarea></label>
      <button class="btn sm" data-save="${esc(o.number)}">Save</button><p class="msg" data-m></p></div></div></td></tr>`).join('') : '<tr><td colspan="7">No orders match.</td></tr>'}
  </tbody></table></div>`;
  $('#oSt').addEventListener('change', e => { ordState.status = e.target.value; orders(); });
  let t; $('#oQ').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { ordState.q = e.target.value; orders().then(() => { const q = $('#oQ'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }); }, 400); });
  $('#oCsv').addEventListener('click', () => csv('tiarae-orders.csv', d.orders.map(o => ({...o, items: o.items.map(x => `${x.q} x ${x.name} ${x.s} ${x.l}`).join('; ')})), ['number', 'created_at', 'status', 'name', 'email', 'phone', 'address', 'area', 'city', 'deliver_to', 'items', 'subtotal', 'discount', 'code', 'delivery', 'total', 'reference', 'notes']));
  view.querySelector('tbody').addEventListener('click', async e => {
    const row = e.target.closest('tr[data-n]'); if (row) { const d2 = $(`tr[data-d="${row.dataset.n}"]`); d2.hidden = !d2.hidden; return; }
    const b = e.target.closest('[data-save]'); if (!b) return; const box = b.closest('.acts'), m = $('[data-m]', box);
    try { await api('order-status', {number: b.dataset.save, status: $('[data-st]', box).value, notes: $('[data-nt]', box).value}); m.textContent = 'Saved.'; m.className = 'msg good'; setTimeout(orders, 700); }
    catch (err) { m.textContent = err.message; m.className = 'msg bad'; } });
};

// ---------- customers and subscribers ----------
const customers = async () => { const d = await api('customers');
  view.innerHTML = `<h1>Customers</h1><div class="bar"><span>${d.customers.length} accounts</span><button class="btn o sm" id="cCsv">Download CSV</button></div>
  <div class="tbl"><table><thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Orders</th><th>Spent</th><th>Newsletter</th></tr></thead><tbody>
  ${d.customers.map(c => `<tr><td>${esc(c.first)} ${esc(c.last)}</td><td>${esc(c.email)}</td><td>${when(c.created_at)}</td><td>${c.orders}</td><td>${naira(c.spent)}</td><td>${c.newsletter ? 'Yes' : 'No'}</td></tr>`).join('') || '<tr><td colspan="6">No accounts yet.</td></tr>'}</tbody></table></div>`;
  $('#cCsv').addEventListener('click', () => csv('tiarae-customers.csv', d.customers, ['first', 'last', 'email', 'created_at', 'orders', 'spent', 'newsletter'])); };

const subscribers = async () => { const d = await api('subscribers'), live = d.subscribers.filter(s => !s.unsubscribed_at);
  view.innerHTML = `<h1>Subscribers</h1><div class="bar"><span>${live.length} subscribed, ${d.subscribers.length - live.length} unsubscribed</span><button class="btn o sm" id="sCsv">Download subscribed list (CSV)</button></div>
  <div class="tbl"><table><thead><tr><th>Email</th><th>Signed up</th><th>Where</th><th>Status</th></tr></thead><tbody>
  ${d.subscribers.map(s => `<tr><td>${esc(s.email)}</td><td>${when(s.created_at)}</td><td>${esc({pop: 'Pop-up', news: 'Home page', list: 'Bundle finder', register: 'Account sign-up'}[s.source] || s.source)}</td><td>${s.unsubscribed_at ? 'Unsubscribed' : 'Subscribed'}</td></tr>`).join('') || '<tr><td colspan="4">No subscribers yet.</td></tr>'}</tbody></table></div>`;
  $('#sCsv').addEventListener('click', () => csv('tiarae-subscribers.csv', live, ['email', 'created_at', 'source'])); };

// ---------- reviews ----------
const reviews = async () => { const [d, s] = await Promise.all([api('reviews'), api('settings')]), sum = s.settings.reviewSummary;
  const form = (r = {}) => `<form class="card" data-id="${r.id || ''}"><h3>${r.id ? 'Edit review' : 'Add a review'}</h3>
    <label>Review<textarea class="input" name="body" required>${esc(r.body)}</textarea></label>
    <div class="row" style="margin-top:12px"><label>First name<input class="input" name="name" value="${esc(r.name)}" required></label><label>Place<input class="input" name="place" value="${esc(r.place)}" placeholder="For example, Lekki"></label></div>
    <div class="row"><label>Stars<select class="input" name="stars">${[5, 4, 3, 2, 1].map(n => `<option${n === (r.stars || 5) ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label>Position<input class="input" name="sort" type="number" value="${r.sort || 0}"></label></div>
    <label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" name="visible"${r.visible === false ? '' : ' checked'}> Show on the home page</label>
    <div class="bar" style="margin:14px 0 0"><button class="btn sm" type="submit">Save</button>${r.id ? '<button class="btn o sm" type="button" data-del>Delete</button>' : ''}<span class="msg" data-m></span></div></form>`;
  view.innerHTML = `<h1>Reviews</h1>
  <div class="grid2"><div class="card"><h3>Headline figure</h3><p class="hint" style="margin:0 0 12px">Shown beside the stars on the home page, for example "4.8 out of 5 from 104 reviews".</p>
    <div class="row"><label>Average rating<input class="input" id="rsR" value="${esc(sum.rating)}"></label><label>Number of reviews<input class="input" id="rsN" type="number" value="${esc(sum.count)}"></label></div><div class="bar"><button class="btn sm" id="rsSave">Save</button><span class="msg" id="rsM"></span></div></div>
  ${form()}</div>
  <h2>On the site (${d.reviews.filter(r => r.visible).length} shown)</h2>
  <div class="tbl"><table><thead><tr><th>Review</th><th>Name</th><th>Stars</th><th>Position</th><th>Shown</th><th></th></tr></thead><tbody>
  ${d.reviews.map(r => `<tr><td style="max-width:520px">${esc(r.body)}</td><td>${esc(r.name)}<small>${esc(r.place)}</small></td><td class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</td><td>${r.sort}</td><td>${r.visible ? 'Yes' : 'No'}</td><td><button class="btn o sm" data-edit="${r.id}">Edit</button></td></tr>`).join('')}</tbody></table></div><div id="rEdit"></div>`;
  const bind = f => f.addEventListener('submit', async e => { e.preventDefault(); const m = $('[data-m]', f);
    try { await api('review', {id: f.dataset.id || undefined, body: f.body.value, name: f.name.value, place: f.place.value, stars: +f.stars.value, sort: +f.sort.value, visible: f.visible.checked}); reviews(); }
    catch (err) { m.textContent = err.message; m.className = 'msg bad'; } });
  $$('form', view).forEach(bind);
  view.addEventListener('click', async e => { const ed = e.target.closest('[data-edit]');
    if (ed) { const r = d.reviews.find(x => x.id === +ed.dataset.edit); $('#rEdit').innerHTML = '<h2>Edit</h2>' + form(r); const f = $('#rEdit form'); bind(f); f.scrollIntoView({behavior: 'smooth'});
      const del = $('[data-del]', f); del && del.addEventListener('click', async () => { if (confirm('Delete this review?')) { await api('review-delete', {id: r.id}); reviews(); } }); } });
  $('#rsSave').addEventListener('click', async () => { try { await api('settings', {reviewSummary: {rating: $('#rsR').value.trim(), count: +$('#rsN').value}}); $('#rsM').textContent = 'Saved.'; $('#rsM').className = 'msg good'; } catch (err) { $('#rsM').textContent = err.message; $('#rsM').className = 'msg bad'; } }); };

// ---------- prices, delivery, stock and codes ----------
const settings = async () => { const {settings: s, catalogue: c} = await api('settings');
  view.innerHTML = `<h1>Prices and delivery</h1><div class="grid2">
  <div class="card"><h3>Prices per bundle (₦)</h3>${Object.entries(c).map(([k, p]) => `<div class="row">${p.lens.map(l => `<label>${esc(p.name)}, ${l.replace('″', ' inches')}<input class="input" type="number" min="0" data-price="${k}|${l}" value="${(s.prices[k] || {})[l] || ''}"></label>`).join('')}</div>`).join('')}</div>
  <div class="card"><h3>Delivery (₦)</h3><div class="row"><label>Lagos delivery fee<input class="input" type="number" min="0" id="feeL" value="${s.fees.lagos}"></label><label>Ibadan delivery fee<input class="input" type="number" min="0" id="feeI" value="${s.fees.ibadan}"></label></div>
    <label>Free Lagos delivery on orders over<input class="input" type="number" min="0" id="free" value="${s.free}"></label><p class="hint">The banner at the top of the site and the Customer Care answers mention ₦100,000. If this figure changes, update that wording in the Website copy tab too.</p></div>
  <div class="card"><h3>Sold out</h3><p class="hint" style="margin:0 0 12px">Ticked shades cannot be bought at checkout.</p>${Object.entries(c).map(([k, p]) => `<p style="margin:10px 0 6px">${esc(p.name)}</p><div class="shades">${p.shades.map(sh => `<label><input type="checkbox" data-so="${k}|${sh}"${s.soldOut.includes(`${k}|${sh}`) ? ' checked' : ''}> ${esc(sh)}</label>`).join('')}</div>`).join('')}</div>
  <div class="card"><h3>Discount codes</h3><p class="hint" style="margin:0 0 12px">One code per line, followed by the percentage off, for example WELCOME10 10.</p>
    <textarea class="input" id="codes" rows="5">${Object.entries(s.discounts).map(([k, v]) => `${k} ${v}`).join('\n')}</textarea>
    <label style="margin-top:12px">Sign-up code shown after a newsletter sign-up<input class="input" id="wcode" value="${esc(s.welcomeCode)}" placeholder="For example, WELCOME10"></label><p class="hint">It must also be listed above to work at checkout.</p></div>
  </div><div class="save"><button class="btn" id="sSave">Save changes</button><span class="msg" id="sM"></span></div>`;
  $('#sSave').addEventListener('click', async () => { const m = $('#sM');
    const prices = {}; $$('[data-price]').forEach(i => { const [k, l] = i.dataset.price.split('|'); (prices[k] = prices[k] || {})[l] = Math.max(0, Math.round(+i.value)); });
    const discounts = {}; for (const line of $('#codes').value.split('\n')) { const [code, pct] = line.trim().split(/\s+/); if (!code) continue; const n = Math.round(+pct);
      if (!(n > 0 && n <= 90)) { m.textContent = `Check the percentage for ${code}.`; m.className = 'msg bad'; return; } discounts[code.toUpperCase()] = n; }
    const wc = $('#wcode').value.trim().toUpperCase(); if (wc && !discounts[wc]) { m.textContent = `Add ${wc} to the discount codes first.`; m.className = 'msg bad'; return; }
    if (Object.values(prices).some(p => Object.values(p).some(v => !v))) { m.textContent = 'Every price needs a value.'; m.className = 'msg bad'; return; }
    try { await api('settings', {prices, discounts, welcomeCode: wc, fees: {lagos: Math.round(+$('#feeL').value), ibadan: Math.round(+$('#feeI').value)}, free: Math.round(+$('#free').value), soldOut: $$('[data-so]:checked').map(i => i.dataset.so)});
      m.textContent = 'Saved. The shop shows the new values straight away.'; m.className = 'msg good'; } catch (err) { m.textContent = err.message; m.className = 'msg bad'; } }); };

// ---------- website copy and emails ----------
// Every piece of wording on the site is listed in /copy.json, page by page. Changes are saved as {page: {original: new wording}}.
let copyState = {pg: 'index', q: ''};
const copyTab = async () => { const [{settings: s, emailDefaults: ed}, man] = await Promise.all([api('settings'), fetch('/copy.json', {cache: 'no-store'}).then(r => r.json())]);
  const copy = JSON.parse(JSON.stringify(s.copy || {})), emails = JSON.parse(JSON.stringify(s.emails || {}));
  const pages = man.pages, opts = pages.map(g => [g.id, g.name]).concat([['emails', 'Emails']]);
  const changed = () => pages.reduce((n, g) => n + Object.keys(copy[g.id] || {}).length, 0);
  const rows = t => Math.max(1, Math.ceil(t.length / 90));
  view.innerHTML = `<h1>Website copy</h1>
  <p class="hint" style="margin:-8px 0 18px">Change any wording on the website. Pick a page, edit the text in its box and press <b>Save changes</b>. The site shows the new wording straight away.
    The menu, footer and pop-ups are under <b>Every page</b>. Prices, delivery fees and reviews have their own tabs.</p>
  <div class="bar"><select class="input" id="cPg">${opts.map(([v, n]) => `<option value="${v}"${v === copyState.pg ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <input class="input" id="cQ" placeholder="Find wording on this page" value="${esc(copyState.q)}"></div>
  <div id="cList"></div>
  <div class="save"><button class="btn" id="cSave">Save changes</button><span class="msg" id="cM"></span></div>`;
  const list = $('#cList');
  const draw = () => { const pg = copyState.pg, q = copyState.q.toLowerCase();
    if (pg === 'emails') { list.innerHTML = Object.entries(ed).map(([k, d]) => { const w = emails[k] || {};
      return `<div class="card copy-e" data-e="${k}"><h3>${k === 'welcome' ? 'Welcome email, sent when an account is created' : 'Newsletter email, sent when someone signs up'}</h3>
        <label>Subject<input class="input" data-f="subject" value="${esc(w.subject || d.subject)}"></label>
        <label>Message<textarea class="input" data-f="body" rows="16">${esc(w.body || d.body)}</textarea></label>
        <p class="hint">Leave a blank line between paragraphs. {first name} is replaced with the customer's first name.</p>
        <button class="btn o sm" type="button" data-er="${k}">Restore original</button></div>`; }).join(''); return; }
    const g = pages.find(x => x.id === pg), mine = copy[pg] || {};
    const items = g.items.filter(t => !q || t.toLowerCase().includes(q) || (mine[t] || '').toLowerCase().includes(q));
    list.innerHTML = items.length ? items.map(t => { const v = t in mine ? mine[t] : t, ch = t in mine;
      return `<div class="copy-i${ch ? ' ch' : ''}"><textarea class="input" rows="${rows(v)}" data-o="${esc(t)}">${esc(v)}</textarea>
        <p class="copy-o"${ch ? '' : ' hidden'}>Original: ${esc(t)} <button type="button" class="lnk" data-r>Restore original</button></p></div>`; }).join('') : '<p>No wording matches.</p>'; };
  draw();
  $('#cPg').addEventListener('change', e => { copyState.pg = e.target.value; copyState.q = ''; $('#cQ').value = ''; $('#cQ').hidden = copyState.pg === 'emails'; draw(); });
  $('#cQ').hidden = copyState.pg === 'emails';
  $('#cQ').addEventListener('input', e => { copyState.q = e.target.value; draw(); });
  list.addEventListener('input', e => { const ta = e.target;
    if (ta.dataset.o != null) { const o = ta.dataset.o, v = ta.value.replace(/\s*\n\s*/g, ' '), m = copy[copyState.pg] = copy[copyState.pg] || {};
      if (v === o) delete m[o]; else m[o] = v; const box = ta.closest('.copy-i'); box.classList.toggle('ch', v !== o); $('.copy-o', box).hidden = v === o; return; }
    const c = ta.closest('[data-e]'); if (c) { const k = c.dataset.e; emails[k] = {subject: $('[data-f=subject]', c).value, body: $('[data-f=body]', c).value}; } });
  list.addEventListener('click', e => { if (e.target.closest('[data-r]')) { const box = e.target.closest('.copy-i'), ta = $('textarea', box); ta.value = ta.dataset.o; ta.dispatchEvent(new Event('input', {bubbles: true})); }
    const er = e.target.closest('[data-er]'); if (er) { delete emails[er.dataset.er]; draw(); } });
  $('#cSave').addEventListener('click', async () => { const m = $('#cM');
    for (const k of Object.keys(emails)) { const d = ed[k], w = emails[k]; if (w.subject.trim() === d.subject && w.body.trim() === d.body) delete emails[k]; }
    try { await api('settings', {copy, emails}); m.textContent = `Saved. ${changed()} ${changed() === 1 ? 'piece' : 'pieces'} of wording changed from the original.`; m.className = 'msg good'; }
    catch (err) { m.textContent = err.message; m.className = 'msg bad'; } }); };

const VIEWS = {orders, customers, subscribers, reviews, settings, copy: copyTab};
fetch('/api/admin/summary').then(r => r.ok ? signedIn() : signedOut()).catch(signedOut);
})();
