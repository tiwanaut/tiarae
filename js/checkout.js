(() => {
const {A, $, $$, P, PRICE, naira, shadeName, dot, imgOf, reveal} = TI;
const STATES = ['Lagos','Abia','Abuja (FCT)','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];
$('#coState').innerHTML = STATES.map(s => `<option>${s}</option>`).join('');
const st = {to:'me', ship:'lagos'};
const sub = () => TI.cart.reduce((n, x) => n + PRICE(x.k, x.l) * x.q, 0);
const fee = () => st.ship === 'lagos' ? (sub() >= 30000 ? 0 : 2500) : 4500;
const ships = () => { const lagos = $('#coState').value === 'Lagos'; if (!lagos) st.ship = 'nation'; else if (st.ship === 'nation') st.ship = 'lagos';
  $('#coShip').innerHTML = (lagos ? [['lagos', 'Lagos next day', 'Order before 2pm', sub() >= 30000 ? 'Free' : naira(2500)]] : [['nation', 'Nationwide', 'Two to five working days', naira(4500)]])
    .map(([v, t, s, pr]) => `<label class="opt on"><span class="rd"></span><div><b>${t}</b><small>${s}</small></div><span>${pr}</span></label>`).join(''); };
const summary = () => { const c = TI.cart;
  if (!c.length) { $('#co').classList.add('empty-co'); $('#coSum').innerHTML = ''; $('.co-f').innerHTML = `<div class="dr-empty"><h1 class="serif d2">Your cart is <em>empty</em></h1><p class="muted">Add a few bundles and come back here to check out.</p><a class="btn" href="shop.html">Shop the collection</a></div>`; return; }
  $('#coSum').innerHTML = `<h2 class="lab">Order summary</h2>${c.map(x => `<div class="sl"><span class="sl-img"><img src="${A(imgOf(x.k, x.s))}" alt=""><i>${x.q}</i></span><div><b>${P[x.k].name}</b><small>${dot(x.s)}${shadeName(x.s)}, ${x.l.replace('″', ' inches')}</small></div><span>${naira(PRICE(x.k, x.l) * x.q)}</span></div>`).join('')}
    <div class="code"><input class="input" placeholder="Discount code" aria-label="Discount code"><button class="btn o" type="button">Apply</button></div>
    <div class="row jb"><span>Subtotal</span><span>${naira(sub())}</span></div><div class="row jb"><span>Delivery</span><span>${fee() ? naira(fee()) : 'Free'}</span></div><div class="row jb tot"><span>Total</span><span>${naira(sub() + fee())}</span></div>`;
  $('#coPay').textContent = `Pay ${naira(sub() + fee())}`; };
$('#coState').addEventListener('change', () => { ships(); summary(); });
$$('[data-to]').forEach(b => b.addEventListener('click', () => { st.to = b.dataset.to; $$('[data-to]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#nmL').textContent = st.to === 'me' ? 'Full name' : "Braider's full name"; }));
document.addEventListener('ti:cart', () => { ships(); summary(); });
ships(); summary();

const f = $('#coForm');
f && f.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); if (!$$('[aria-invalid=true]', f).length) $('#coMsg').textContent = ''; });
f && f.addEventListener('submit', e => { e.preventDefault(); if (!TI.cart.length) return;
  const bads = $$('input[required]', f).filter(i => !i.value.trim() || !i.checkValidity()), bad = bads[0];
  if (bad) { bads.forEach(i => i.setAttribute('aria-invalid', 'true')); const n = bads.length; $('#coMsg').textContent = n > 1 ? `Please complete the ${n} highlighted fields.` : bad.type === 'email' && bad.value ? 'Please enter a valid email address.' : 'Please complete the highlighted field.'; $('#coMsg').className = 'fine bad'; bad.focus(); return; }
  const btn = $('#coPay'); btn.classList.add('busy'); btn.textContent = 'Processing';
  setTimeout(() => {
    const v = n => f.elements[n].value.trim(), first = v('name').split(' ')[0], now = new Date(), lagos = st.ship === 'lagos';
    const day = d => d.toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'}); const tmr = new Date(now); tmr.setDate(now.getDate() + (lagos ? 1 : 3));
    $('#dNo').textContent = `Order TH-${10480 + Math.floor(Math.random() * 900)}`;
    $('#dT').innerHTML = `Thank you, <em>${st.to === 'me' ? first : 'for your order'}</em>`;
    $('#dS').textContent = `Your order is confirmed. A receipt and tracking link are on their way to ${v('email')}.`;
    $('#dEta').textContent = lagos ? 'Arrives tomorrow' : `Arrives by ${day(tmr)}`;
    $('#dAt').textContent = `Today, ${now.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'})}`; $('#dOut').textContent = lagos ? 'Tomorrow morning' : 'In one to two days'; $('#dDel').textContent = lagos ? 'Tomorrow' : day(tmr);
    $('#dItems').innerHTML = TI.cart.map(x => `<div class="sl"><span class="sl-img"><img src="${A(imgOf(x.k, x.s))}" alt=""><i>${x.q}</i></span><div><b>${P[x.k].name}</b><small>${shadeName(x.s)}, ${x.l.replace('″', ' inches')}</small></div><span>${naira(PRICE(x.k, x.l) * x.q)}</span></div>`).join('') + `<div class="row jb tot"><span>Total paid</span><span>${naira(sub() + fee())}</span></div>`;
    $('#dAddr').innerHTML = `<b>${v('name')}</b><small>${v('address')}, ${v('area')}, ${$('#coState').value}</small>`;
    $('#dShip').innerHTML = `<b>${lagos ? 'Lagos next day' : 'Nationwide'}</b><small>Paid with Paystack</small>`;
    TI.clearCart(); $('#co').hidden = true; $('#done').hidden = false; scrollTo(0, 0); TI.lenis && TI.lenis.scrollTo(0, {immediate:true}); reveal($('#done'));
    requestAnimationFrame(() => $('#done').classList.add('in')); }, 900); });
})();
