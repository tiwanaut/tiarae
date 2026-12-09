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
// one side panel, docked beside the page on wide screens so the page stays in view
let panel = '';
const drawer = (title, body, foot, o = {}) => { const d = $('#drawer'); panel = o.kind || 'edit';
  $('#dTitle').textContent = title; $('#dTools').innerHTML = o.tools || ''; $('#dBody').innerHTML = body; $('#dBody').classList.toggle('flush', !!o.flush); $('#dBody').scrollTop = 0;
  $('#dFoot').innerHTML = foot || ''; $('#dFoot').hidden = !foot;
  d.classList.toggle('wide', !!o.wide); document.body.classList.toggle('wide', !!o.wide);
  d.classList.add('on'); $('#scrim').classList.add('on'); document.body.classList.add('docked'); d.setAttribute('aria-hidden', 'false'); $$('#dBody textarea').forEach(grow); };
const closeDrawer = () => { panel = ''; $('#drawer').classList.remove('on'); $('#scrim').classList.remove('on'); document.body.classList.remove('docked', 'wide'); $('#drawer').setAttribute('aria-hidden', 'true'); };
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
const SHOP = location.hostname.startsWith('admin.') ? `${location.protocol}//${location.host.replace(/^admin\./, '')}`
  : /-admin\.vercel\.app$/.test(location.hostname) ? `${location.protocol}//${location.host.replace(/-admin\.vercel\.app$/, '.vercel.app')}` : location.origin;
$('#toShop').addEventListener('click', () => { closeMenu(); preview('/'); });
$('#helpBtn').addEventListener('click', () => { closeMenu(); help(); });
const closeMenu = () => $('aside').classList.remove('open');
$('#menuBtn').addEventListener('click', () => $('aside').classList.toggle('open'));
$$('aside nav a').forEach(a => a.addEventListener('click', closeMenu));
const signedOut = () => { $('#app').hidden = true; $('#login').hidden = false; setTimeout(() => $('#loginF input').focus(), 50); };
const signedIn = () => { $('#login').hidden = true; $('#app').hidden = false; route(); };
$('#loginF').addEventListener('submit', async e => { e.preventDefault(); const m = $('#loginMsg'), b = $('button', e.target); m.textContent = ''; b.disabled = true;
  try { await api('login', {password: e.target.password.value}); e.target.reset(); signedIn(); } catch (err) { m.textContent = err.message; } finally { b.disabled = false; } });
$('#out').addEventListener('click', async () => { await api('logout', {}).catch(() => {}); signedOut(); });
let current = 'overview';
const route = async () => {
  if (dirty && !confirm('Leave without saving your changes?')) { history.replaceState(null, '', '#' + current); return; }
  setDirty(false); if (panel === 'edit') closeDrawer();
  const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'overview'; current = v;
  if (panel === 'help') help();
  $$('aside nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const fresh = view.cloneNode(false); view.replaceWith(fresh); view = fresh; // drops the last page's listeners
  view.innerHTML = '<div class="skel" style="width:30%;height:26px"></div><div class="skel"></div><div class="skel"></div><div class="skel" style="width:70%"></div>';
  try { await VIEWS[v](); } catch (err) { view.innerHTML = `<div class="head"><div><h1>Something went wrong</h1><p>${esc(err.message)}</p></div></div>`; }
  view.classList.add('in'); };
addEventListener('hashchange', route);
const head = (title, sub, actions) => `<div class="head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${actions ? `<div class="act">${actions}</div>` : ''}</div>`;
const compact = n => n >= 1e6 ? '₦' + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'm' : n >= 1e3 ? '₦' + Math.round(n / 1e3) + 'k' : '₦' + n;
const pill = s => `<span class="pill ${esc(s.split(' ')[0])}">${esc(s)}</span>`;

// ---------- overview: figures and charts ----------
const ov = {days: 30, metric: 'sales'};
const METRICS = {sales: ['Sales', naira], orders: ['Orders', v => String(v)], bundles: ['Bundles', v => String(v)]};
const label = (d, step) => { const x = new Date(d + (d.length === 7 ? '-01' : '') + 'T00:00:00Z');
  return step === 'month' ? x.toLocaleDateString('en-GB', {month: 'short', year: '2-digit', timeZone: 'UTC'}) : (step === 'week' ? 'w/c ' : '') + x.toLocaleDateString('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'}); };
const overview = async () => {
  const [s, st, d] = await Promise.all([api('summary'), api('stats?days=' + ov.days), api('orders?status=Paid&q=')]);
  $('#nOrders').textContent = s.to_send || '';
  view.innerHTML = head('Overview') + `
  <div class="stats"><div><b>${s.to_send}</b><span>To send</span></div><div><b>${s.on_the_way}</b><span>Out for delivery</span></div><div><b id="kS">${naira(st.totals.sales)}</b><span id="kSl">Sales</span></div><div><b id="kO">${st.totals.orders}</b><span id="kOl">Orders</span></div></div>
  <div class="filters"><div class="seg" id="fDays">${[[7, '7 days'], [30, '30 days'], [90, '90 days'], [365, '12 months']].map(([v, n]) => `<button data-v="${v}" aria-pressed="${v === ov.days}">${n}</button>`).join('')}</div>
    <div class="seg" id="fMet">${Object.entries(METRICS).map(([k, [n]]) => `<button data-v="${k}" aria-pressed="${k === ov.metric}">${n}</button>`).join('')}</div></div>
  <div class="ccard" id="cMain"></div>
  <div class="cgrid"><div class="ccard" id="cTex"></div><div class="ccard" id="cShade"></div></div>
  <div class="sub2"><h2>To send</h2><a class="link" href="#orders" style="margin-left:auto">All orders</a></div>
  <div class="tbl"><table class="cards"><tbody>${d.orders.slice(0, 6).map(orderRow).join('')}</tbody></table>${d.orders.length ? '' : '<div class="empty">Nothing waiting to be sent</div>'}</div>`;
  let data = st;
  const draw = () => { const [mName, fmt] = METRICS[ov.metric], range = {7: 'last 7 days', 30: 'last 30 days', 90: 'last 90 days', 365: 'last 12 months'}[ov.days];
    $('#kS').textContent = naira(data.totals.sales); $('#kSl').textContent = 'Sales, ' + range.replace('last ', '');
    $('#kO').textContent = data.totals.orders; $('#kOl').textContent = 'Orders, ' + range.replace('last ', '');
    $('#cMain').innerHTML = `<h3>${mName} · ${range}</h3><div class="big">${fmt(data.totals[ov.metric])}</div><div class="chart" id="bars"></div>
      <button class="link" id="asTable" style="margin-top:10px">Show as table</button><div id="tbl2" hidden></div>`;
    barChart($('#bars'), data.series.map(x => ({label: label(x.d, data.step), v: x[ov.metric]})), fmt);
    $('#asTable').addEventListener('click', e => { const t = $('#tbl2'); t.hidden = !t.hidden; e.target.textContent = t.hidden ? 'Show as table' : 'Hide table';
      t.innerHTML = `<table class="ttable"><thead><tr><th>${data.step === 'month' ? 'Month' : data.step === 'week' ? 'Week' : 'Day'}</th><th class="num">${mName}</th></tr></thead><tbody>${data.series.map(x => `<tr><td>${label(x.d, data.step)}</td><td class="num">${fmt(x[ov.metric])}</td></tr>`).join('')}</tbody></table>`; });
    const hb = (title, rows, note) => { const max = Math.max(1, ...rows.map(r => r[ov.metric]));
      return `<h3>${title}</h3>${rows.length && rows.some(r => r[ov.metric]) ? `<div class="hbars">${rows.map(r => `<div class="hb"><span class="nm" title="${esc(r.name)}">${esc(r.name)}</span><span class="t"><i style="width:${r[ov.metric] / max * 100}%"></i></span><b>${fmt(r[ov.metric])}</b></div>`).join('')}</div>${note ? `<p class="hint" style="margin-top:12px">${note}</p>` : ''}` : '<div class="empty" style="padding:28px 0">No sales in this period</div>'}`; };
    $('#cTex').innerHTML = hb('By texture', [...data.textures].sort((a, b) => b[ov.metric] - a[ov.metric]), ov.metric === 'sales' ? 'Before discounts and delivery' : '');
    $('#cShade').innerHTML = hb('Top shades', [...data.shades].sort((a, b) => b[ov.metric] - a[ov.metric]).slice(0, 6), ov.metric === 'sales' ? 'Before discounts and delivery' : ''); };
  draw();
  const refetch = async () => { $$('.ccard', view).forEach(c => c.classList.add('busy')); try { data = await api('stats?days=' + ov.days); draw(); } catch (e) { toast(e.message, true); } $$('.ccard', view).forEach(c => c.classList.remove('busy')); };
  $('#fDays').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; ov.days = +b.dataset.v; $$('#fDays button').forEach(x => x.setAttribute('aria-pressed', x === b)); refetch(); });
  $('#fMet').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; ov.metric = b.dataset.v; $$('#fMet button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  bindOrderRows(d.orders, d.statuses);
  const ro = new ResizeObserver(() => { const el = $('#bars'); if (el && el.offsetWidth !== +el.dataset.w) draw(); }); ro.observe($('#cMain'));
};
// a bar per day, week or month; the bar column is the hover target and the tooltip shows the value
const barChart = (el, pts, fmt) => { const W = el.offsetWidth || 600, H = 200, padL = 44, padB = 22, padT = 8, n = pts.length;
  el.dataset.w = W; const max = Math.max(...pts.map(p => p.v)), top = max ? niceMax(max) : 1, ticks = [0, top / 2, top];
  const cw = (W - padL) / n, bw = Math.max(2, Math.min(28, cw - 2)), y = v => padT + (H - padT - padB) * (1 - v / top);
  const every = Math.ceil(n / Math.max(2, Math.floor((W - padL) / 70)));
  const axis = v => fmt === naira ? compact(v) : String(Math.round(v));
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Bar chart">
    ${ticks.map(t => `<line class="gl" x1="${padL}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${padL - 8}" y="${y(t) + 4}" text-anchor="end">${axis(t)}</text>`).join('')}
    ${pts.map((p, i) => { const x = padL + i * cw + (cw - bw) / 2, h = Math.max(0, H - padB - y(p.v)), r = Math.min(4, bw / 2, h);
      const path = h ? `M${x},${H - padB} V${H - padB - h + r} Q${x},${H - padB - h} ${x + r},${H - padB - h} H${x + bw - r} Q${x + bw},${H - padB - h} ${x + bw},${H - padB - h + r} V${H - padB} Z` : '';
      return `<rect class="hit" data-i="${i}" tabindex="0" x="${padL + i * cw}" y="${padT}" width="${cw}" height="${H - padT - padB}" aria-label="${esc(p.label)}: ${esc(fmt(p.v))}"/><path class="bar" d="${path}"/>${i % every === 0 ? `<text class="ax" x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${esc(p.label)}</text>` : ''}`; }).join('')}
  </svg><div class="tip"><b></b><span></span></div>`;
  const tip = $('.tip', el), show = r => { const i = +r.dataset.i, p = pts[i], bx = padL + i * cw + cw / 2;
    $('b', tip).textContent = fmt(p.v); $('span', tip).textContent = p.label; tip.style.left = Math.min(W - 60, Math.max(60, bx)) + 'px'; tip.style.top = y(p.v) + 'px'; tip.classList.add('on'); };
  $$('.hit', el).forEach(r => { r.addEventListener('pointerenter', () => show(r)); r.addEventListener('focus', () => show(r)); r.addEventListener('pointerleave', () => tip.classList.remove('on')); r.addEventListener('blur', () => tip.classList.remove('on')); });
};
const niceMax = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };

// ---------- orders ----------
const ord = {status: '', q: ''};
const bundles = o => o.items.reduce((n, x) => n + x.q, 0);
const orderRow = o => `<tr class="click" data-n="${esc(o.number)}"><td class="c-a"><b>${esc(o.number)}</b><small>${bundles(o)} ${bundles(o) === 1 ? 'bundle' : 'bundles'}</small></td><td class="c-c">${esc(o.name)}<small>${esc(o.email)}</small></td>
  <td class="c-x">${city(o.city)}<small>${o.deliver_to === 'braider' ? 'To braider' : 'To customer'}</small></td><td class="num c-d">${naira(o.total)}</td><td class="c-b">${pill(o.status)}</td><td class="num c-x">${day(o.created_at)}</td></tr>`;
const bindOrderRows = (list, statuses) => $$('tr[data-n]', view).forEach(tr => tr.addEventListener('click', () => openOrder(list.find(o => o.number === tr.dataset.n), statuses)));
const orders = async () => {
  const [s, d] = await Promise.all([api('summary'), api(`orders?status=${encodeURIComponent(ord.status)}&q=${encodeURIComponent(ord.q)}`)]);
  $('#nOrders').textContent = s.to_send || '';
  view.innerHTML = head('Orders', '', '<button class="btn g" id="oCsv">Export</button>') + `
  <div class="tools"><div class="chips">${['', ...d.statuses].map(x => `<button class="chip" data-st="${x}" aria-pressed="${x === ord.status}">${x || 'All'}</button>`).join('')}</div>
    <input class="input" id="oQ" placeholder="Search" value="${esc(ord.q)}" style="margin-left:auto"></div>
  <div class="tbl"><table class="cards"><thead><tr><th>Order</th><th>Customer</th><th>Delivery</th><th class="num">Total</th><th>Status</th><th class="num">Placed</th></tr></thead><tbody>
  ${d.orders.map(orderRow).join('')}
  </tbody></table>${d.orders.length ? '' : '<div class="empty">No orders yet</div>'}</div>`;
  $$('.chip', view).forEach(c => c.addEventListener('click', () => { ord.status = c.dataset.st; orders(); }));
  let t; $('#oQ').addEventListener('input', e => { clearTimeout(t); t = setTimeout(async () => { ord.q = e.target.value; await orders(); const q = $('#oQ'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }, 350); });
  $('#oCsv').addEventListener('click', () => csv('tiarae-orders.csv', d.orders.map(o => ({...o, items: o.items.map(x => `${x.q} x ${x.name} ${x.s} ${x.l}`).join('; ')})), ['number', 'created_at', 'status', 'name', 'email', 'phone', 'address', 'area', 'city', 'deliver_to', 'items', 'subtotal', 'discount', 'code', 'delivery', 'total', 'reference', 'notes']));
  bindOrderRows(d.orders, d.statuses);
};
const openOrder = (o, statuses = ['Awaiting payment', 'Paid', 'Processing', 'Out for delivery', 'Delivered', 'Cancelled']) => {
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
  $('#dSave').addEventListener('click', e => run(e.currentTarget, async () => { await api('order-status', {number: o.number, status: $('#dSt').value, notes: $('#dNt').value}); closeDrawer(); VIEWS[current](); }, 'Order updated'));
};

// ---------- customers and subscribers ----------
const search = () => $('#q', view).addEventListener('input', e => { const q = e.target.value.toLowerCase(); $$('tr[data-s]', view).forEach(r => r.hidden = !r.dataset.s.includes(q)); });
const customers = async () => { const d = await api('customers');
  view.innerHTML = head('Customers', `${d.customers.length} ${d.customers.length === 1 ? 'account' : 'accounts'}`, '<button class="btn g" id="cCsv">Export</button>') + `
  <div class="tools"><input class="input" id="q" placeholder="Search"></div>
  <div class="tbl"><table class="cards"><thead><tr><th>Name</th><th>Joined</th><th class="num">Orders</th><th class="num">Spent</th><th>Newsletter</th></tr></thead><tbody>
  ${d.customers.map((c, i) => `<tr class="click" data-c="${i}" data-s="${esc(`${c.first} ${c.last} ${c.email}`.toLowerCase())}"><td class="c-a">${esc(c.first)} ${esc(c.last)}<small>${esc(c.email)}</small></td><td class="c-x">${day(c.created_at)}</td><td class="num c-d">${c.orders} ${c.orders === 1 ? 'order' : 'orders'}</td><td class="num c-b">${naira(c.spent)}</td><td class="c-x">${c.newsletter ? 'Yes' : '<span class="hint">No</span>'}</td></tr>`).join('')}
  </tbody></table>${d.customers.length ? '' : '<div class="empty">No accounts yet</div>'}</div>`;
  $$('tr[data-c]', view).forEach(tr => tr.addEventListener('click', () => openCustomer(d.customers[+tr.dataset.c])));
  search(); $('#cCsv').addEventListener('click', () => csv('tiarae-customers.csv', d.customers, ['first', 'last', 'email', 'created_at', 'orders', 'spent', 'newsletter'])); };
const openCustomer = async c => {
  drawer(`${c.first} ${c.last}`, '<div class="skel"></div><div class="skel"></div>');
  const d = await api('orders?status=&q=' + encodeURIComponent(c.email)), mine = d.orders.filter(o => o.email.toLowerCase() === c.email.toLowerCase());
  $('#dBody').innerHTML = `<dl class="dl"><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd><dt>Joined</dt><dd>${when(c.created_at)}</dd><dt>Spent</dt><dd>${naira(c.spent)}</dd><dt>Newsletter</dt><dd>${c.newsletter ? 'Subscribed' : 'Not subscribed'}</dd></dl>
    <h3 style="font-size:13px;font-weight:600;margin-bottom:6px">Orders</h3>${mine.length ? `<table class="cards"><tbody>${mine.map(orderRow).join('')}</tbody></table>` : '<p class="hint">No orders yet</p>'}`;
  $$('#dBody tr[data-n]').forEach(tr => tr.addEventListener('click', () => openOrder(mine.find(o => o.number === tr.dataset.n), d.statuses)));
};
const WHERE = {pop: 'Pop-up', news: 'Home page', list: 'Bundle finder', register: 'Account sign-up'};
const subscribers = async () => { const d = await api('subscribers'), live = d.subscribers.filter(s => !s.unsubscribed_at);
  view.innerHTML = head('Subscribers', `${live.length} subscribed`, '<button class="btn g" id="sCsv">Export</button>') + `
  <div class="tools"><input class="input" id="q" placeholder="Search"></div>
  <div class="tbl"><table class="cards"><thead><tr><th>Email</th><th>Signed up</th><th>Where</th><th>Status</th></tr></thead><tbody>
  ${d.subscribers.map(s => `<tr data-s="${esc(s.email)}"><td class="c-a">${esc(s.email)}</td><td class="c-c">${day(s.created_at)}</td><td class="c-d">${esc(WHERE[s.source] || s.source)}</td><td class="c-b">${s.unsubscribed_at ? '<span class="hint">Unsubscribed</span>' : 'Subscribed'}</td></tr>`).join('')}
  </tbody></table>${d.subscribers.length ? '' : '<div class="empty">No subscribers yet</div>'}</div>`;
  search(); $('#sCsv').addEventListener('click', () => csv('tiarae-subscribers.csv', live, ['email', 'created_at', 'source'])); };

// ---------- reviews ----------
const starRow = n => `<span class="stars">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
const reviews = async () => { const [d, s] = await Promise.all([api('reviews'), api('settings')]), sum = s.settings.reviewSummary;
  view.innerHTML = head('Reviews', 'Shown along the bottom of the home page', '<button class="btn" id="rAdd">Add review</button>') + `
  <div class="sec"><div><h2>Headline</h2><p>Shown beside the stars</p></div><div class="grid hl">
    <label class="f">Rating<input class="input" id="rsR" value="${esc(sum.rating)}"></label><label class="f">Reviews<input class="input" id="rsN" type="number" value="${esc(sum.count)}"></label>
    <div><button class="btn g" id="rsSave">Save</button></div></div></div>
  <div class="tbl"><table class="cards"><thead><tr><th>Stars</th><th>Review</th><th>Shown</th></tr></thead><tbody>
  ${d.reviews.map(r => `<tr class="click" data-id="${r.id}"><td class="c-a">${starRow(r.stars)}</td><td class="c-c"><div class="clip">${esc(r.body)}</div><small>${esc(r.name)}${r.place ? ' · ' + esc(r.place) : ''}</small></td><td class="c-b"><button class="sw" role="switch" aria-checked="${r.visible}" aria-label="Shown on the home page" data-vis="${r.id}"></button></td></tr>`).join('')}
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
  view.innerHTML = head('Website copy', 'Edit any wording on the site', '<button class="btn g" id="cPrev">Preview</button>') + '<div class="copy"><div class="pages" id="cPages"></div><div class="fields" id="cList"></div></div>';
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
  const changed = () => { setDirty(true, save, () => { copy = clone(s.copy); emails = clone(s.emails); draw(); sendDraft(copy); }); sendDraft(copy); };
  draw(); draft = () => copy;
  $('#cPrev', view).addEventListener('click', () => preview(PREVIEW_PATH[copyPg] || '/'));
  $('#cPages', view).addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (!b) return; copyPg = b.dataset.pg; draw(); scrollTo({top: 0, behavior: 'smooth'}); if (panel === 'preview' && PREVIEW_PATH[copyPg]) preview(PREVIEW_PATH[copyPg]); });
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

// ---------- preview: the shop in the side panel, showing unsaved wording while it is edited ----------
const PREVIEW_PATH = {index: '/', shop: '/shop.html', product: '/product.html?k=amara', about: '/about.html', guide: '/guide.html', care: '/care.html', checkout: '/checkout.html', reset: '/reset.html', all: '/'};
const PAGES = [['/', 'Home'], ['/shop.html', 'Shop'], ['/product.html?k=amara', 'Amara Curls'], ['/product.html?k=noa', 'Noa Straight'], ['/product.html?k=moriah', 'Moriah Wave'], ['/about.html', 'About'], ['/guide.html', 'Hair guide'], ['/care.html', 'Customer care'], ['/checkout.html', 'Checkout']];
let draft = null, dt;
const sendDraft = c => { clearTimeout(dt); dt = setTimeout(() => { const f = $('#pvFrame'); if (f && f.contentWindow) f.contentWindow.postMessage({tiCopy: c}, SHOP); }, 150); };
const preview = path => {
  drawer('Preview', `<div class="pv-bar"><select class="input" id="pvPage">${PAGES.map(([u, n]) => `<option value="${u}"${u === path ? ' selected' : ''}>${n}</option>`).join('')}</select><span class="hint">${draft ? 'Shows unsaved wording' : ''}</span></div>
    <iframe id="pvFrame" src="${SHOP + path}" title="Shop preview"></iframe>`, '',
    {kind: 'preview', wide: true, flush: true, tools: `<button class="x" id="pvReload" aria-label="Reload"><svg class="i" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg></button><a class="x" href="${SHOP + path}" target="_blank" rel="noopener" id="pvOpen" aria-label="Open in a new tab"><svg class="i" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg></a>`});
  const f = $('#pvFrame'); f.addEventListener('load', () => { if (draft) sendDraft(draft()); });
  $('#pvPage').addEventListener('change', e => { f.src = SHOP + e.target.value; $('#pvOpen').href = SHOP + e.target.value; });
  $('#pvReload').addEventListener('click', () => { f.src = f.src; });
};

// ---------- help: the handoff guide, page by page ----------
const HELP = {
  overview: ['Overview', ['The top row shows orders to send and orders out for delivery', 'Pick a period and choose Sales, Orders or Bundles to change the charts', 'Hover over a bar to see its figure', 'Select an order under To send to open it']],
  orders: ['Orders', ['Select <b>Paid</b> to see orders waiting to be sent', 'Select an order to open it beside the list', 'Set the status to <b>Processing</b> when packing and select Save', 'Set <b>Out for delivery</b> when the rider collects it and add the rider\'s name as a note', 'Set <b>Delivered</b> once the customer has it', '<b>Awaiting payment</b> means checkout was not finished. Do not send these'], 'Status changes do not email the customer. Export downloads the list as a spreadsheet.'],
  customers: ['Customers', ['Search by name or email', 'Select a customer to see their details and orders', 'Select an order there to open it']],
  subscribers: ['Subscribers', ['Everyone on the mailing list with where they signed up', 'Export downloads everyone still subscribed', 'Newsletters are sent from Loops']],
  reviews: ['Reviews', ['Select <b>Add review</b> and fill in the review, name, place and stars', 'Select a review to edit or delete it', 'Use the switch to hide a review without deleting it', 'Headline sets the rating and count beside the stars'], 'Only add reviews customers have genuinely given.'],
  prices: ['Prices', ['Change a price or fee and select <b>Save</b> in the bar at the bottom', 'Tap a shade under Sold out to stop it being bought. Tap again to restock', 'Select <b>Add code</b> for a discount code and enter the percentage off', 'Choose a sign-up code to show new subscribers'], 'If the free delivery amount changes also update the banner and FAQs in Website copy.'],
  copy: ['Website copy', ['Choose a page on the left. Menu, footer and pop-ups are under Every page', 'Edit any box. A dot marks each change', 'Select <b>Preview</b> to see the page beside your edits', 'Select <b>Save</b> in the bar at the bottom to publish', 'Select <b>Restore</b> under a box to undo a change'], 'Emails holds the welcome and newsletter emails. {first name} becomes the customer\'s name.'],
  setup: ['Setup', ['Each card shows whether an account is connected', 'Paste a new key and select Save to replace one', 'Open How to connect on a card for the steps'], 'Keys are stored encrypted and never shown in full.'],
};
const ACCOUNTS = [
  ['Neon', 'Database', 'https://console.neon.tech', ['Holds orders, customers, reviews and settings', 'Sign in to Neon to see usage or restore a backup under <b>Branches</b>', 'The connection string lives in Vercel as DATABASE_URL. Change it only with the website manager']],
  ['Paystack', 'Payments', 'https://dashboard.paystack.com', ['Payments and refunds are under <b>Transactions</b>', 'Keys are under <b>Settings</b> then <b>API Keys & Webhooks</b>', 'If a key changes paste the new one in Setup', 'The webhook link in Setup must match Paystack\'s Live Webhook URL']],
  ['Resend', 'Emails', 'https://resend.com', ['Sends order, welcome, newsletter and password emails', '<b>Emails</b> shows every email sent and whether it arrived', 'The domain under <b>Domains</b> must show Verified', 'If the key changes paste the new one in Setup']],
  ['Vercel', 'Hosting', 'https://vercel.com/dashboard', ['Hosts the shop and this admin panel', '<b>Deployments</b> shows each update to the site', '<b>Settings</b> then <b>Domains</b> holds the shop and admin addresses', '<b>Settings</b> then <b>Environment Variables</b> holds the admin password', 'Redeploy after changing a variable']],
  ['Loops', 'Newsletters', 'https://app.loops.so', ['New subscribers arrive automatically', 'Write and send newsletters under <b>Campaigns</b>', 'Unsubscribes from either side are respected', 'If the key changes paste the new one in Setup']],
];
const help = () => { const cur = HELP[current] ? current : 'overview';
  const topic = (k, [t, steps, note]) => `<details${k === cur ? ' open' : ''}><summary>${t}</summary><ol>${steps.map(x => `<li>${x}</li>`).join('')}</ol>${note ? `<p>${note}</p>` : ''}</details>`;
  drawer('Help', `<div class="help"><p class="grp">This page</p>${topic(cur, HELP[cur])}
    <p class="grp">Other pages</p>${Object.entries(HELP).filter(([k]) => k !== cur).map(([k, v]) => topic(k, v)).join('')}
    <p class="grp">Accounts</p>${ACCOUNTS.map(([n, what, link, steps]) => `<details><summary>${n} <span class="hint">${what}</span></summary><ul>${steps.map(x => `<li>${x}</li>`).join('')}</ul><p><a class="link" href="${link}" target="_blank" rel="noopener">Open ${n}</a></p></details>`).join('')}
    <p class="grp">Need more help</p><p style="margin-top:4px">Contact the website manager for new products, photos, pages or delivery cities.</p></div>`, '', {kind: 'help'});
};

const VIEWS = {overview, orders, customers, subscribers, reviews, prices, copy: copyTab, setup};
fetch('/api/admin/summary').then(r => r.ok ? signedIn() : signedOut()).catch(signedOut);
})();
