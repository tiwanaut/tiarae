// ───────── PRODUCT PAGE
const info = (o = {}) => { const p = P.amara; return `<div style="${o.w ? 'width:' + o.w + 'px' : 'flex:1'}">
  <div class="xs muted" style="margin-bottom:24px">Shop / Amara Curls</div>
  <div class="h d1" style="font-size:${o.big ? 64 : 52}px">Amara <em>Curls</em></div>
  <div class="row ac g12" style="margin:12px 0 20px">${stars(13)}<span class="xs muted">4.9 · <span style="text-decoration:underline;text-underline-offset:3px">128 reviews</span></span></div>
  <div class="h d3" style="margin-bottom:16px">₦9,000</div>
  <p class="sm muted" style="max-width:440px;margin-bottom:32px">Full, defined curls with plenty of volume, for boho and French curl styles.</p>
  <div class="row jb sm" style="margin-bottom:14px"><span>Colour: <span class="muted">30/33</span></span>${o.out ? '' : `<span class="xs lk" style="font-size:12px">Compare shades</span>`}</div>
  ${o.tiles ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:32px">${P.amara.shades.map((s, i) => `<div style="border:1px solid ${i === 1 ? 'var(--cocoa)' : 'var(--sand)'};padding:8px;${i === 6 ? 'opacity:.45' : ''}"><div class="ph" style="height:64px;background:#FAF8F5"><img class="prod" src="${A(P.amara.imgs[i])}" style="padding:4px"></div><div class="xs c" style="margin-top:6px">${s}</div></div>`).join('')}</div>`
  : `<div style="margin-bottom:32px">${swRow(p.shades, 7, 30, o.out ? 6 : 1, [6])}</div>`}
  ${o.out ? `<div style="background:var(--tint);padding:20px;margin:-12px 0 32px"><div class="sm" style="margin-bottom:4px">Colour 4 is sold out</div><div class="xs muted" style="margin-bottom:14px">Back in about two weeks. We'll email you the day it lands.</div><div class="row g8"><div class="input" style="flex:1;background:var(--ivory);height:44px">Email address</div><span class="btn sm" style="height:44px">Notify me</span></div></div>` : ''}
  <div class="sm" style="margin-bottom:14px">Length</div><div class="row g8" style="margin-bottom:32px"><span class="len">12″ · ₦7,500</span><span class="len on">24″ · ₦9,000</span></div>
  <div class="row jb sm" style="margin-bottom:14px"><span>Quantity</span><span class="xs muted">Most full looks use 5 bundles</span></div>
  <div class="row g8"><div class="qty"><span>${ic('minus', 14)}</span><span>5</span><span>${ic('plus', 14)}</span></div><span class="btn ${o.out ? '' : ''}" style="flex:1">Add to cart · ₦45,000</span><span class="len" style="height:48px;min-width:48px;padding:0">${ic('heart', 20)}</span></div>
  <div class="row g24 xs muted" style="margin-top:20px;white-space:nowrap"><span class="row ac g8">${ic('truck', 16)} Lagos next day</span><span class="row ac g8">${ic('lock', 16)} Secure payment</span><span class="row ac g8">${ic('ig', 16)} Ask us on Instagram</span></div>
  ${o.acc ? `<div style="margin-top:40px">${['Description','Hair care instructions','Delivery and returns'].map(x => `<div class="acc">${x}${ic('plus', 16)}</div>`).join('')}<div class="rule"></div></div>` : ''}
</div>`; };

frame('pdp-a', 'Product · A · Thumbnails, main image, details on the right (brief order)', `${hdrA('Shop', 0)}
<div class="row" style="padding:48px 64px 96px;gap:64px">
  <div class="row g16" style="width:680px"><div class="col g12" style="width:80px">${['amara-b2.jpg','girl1-5.jpg','girl1-3.jpg','amara-cam.jpg','girl2-3.jpg'].map((im, i) => `<div class="ph" style="height:100px;${i === 0 ? 'outline:1px solid var(--cocoa);outline-offset:2px' : 'opacity:.75'}"><img ${i === 0 ? 'class="prod" style="padding:6px"' : ''} src="${A(im)}"></div>`).join('')}<div class="ph row ac jc" style="height:100px;background:var(--cocoa)"><span class="play" style="width:32px;height:32px">${ic('play', 14)}</span></div></div>
  <div class="ph" style="flex:1;height:760px"><img class="prod" src="${A('amara-b2.jpg')}" style="padding:10% 14%"><div class="heart" style="top:20px;right:20px">${ic('heart', 22)}</div><div class="xs" style="position:absolute;left:20px;bottom:20px;color:var(--mocha)">Natural light, unedited</div></div></div>
  ${info({acc:1})}</div>`);

frame('pdp-b', 'Product · B · Bundle-only gallery, sticky details, shade tiles', `${hdrA('Shop', 0)}
<div class="row" style="gap:64px;padding-right:64px">
  <div style="width:720px;display:grid;grid-template-columns:1fr 1fr;gap:4px">
    <div class="ph" style="height:720px;grid-column:span 2"><img class="prod" src="${A('amara-b2.jpg')}" style="padding:7% 16%"><div class="heart" style="top:20px;right:20px">${ic('heart', 22)}</div><div class="xs" style="position:absolute;left:24px;bottom:20px;color:var(--mocha)">Colour 30/33, natural light, unedited</div></div>
    ${[['amara-b4.jpg','Also in Black'],['amara-b7.jpg','Also in Colour 33']].map(([im, t]) => `<div class="ph" style="height:400px"><img class="prod" src="${A(im)}" style="padding:10% 18%"><div class="xs" style="position:absolute;left:20px;bottom:16px;color:var(--mocha)">${t}</div></div>`).join('')}</div>
  <div style="padding-top:56px">${info({tiles:1, w:476})}</div></div>
  ${note(1, 760, 1060, 'Details stay pinned while images scroll. Only the bundle is shown: no model photos on product pages.', 260)}`);

frame('pdp-c', 'Product · C · Wide gallery with captioned slides, swatch changes the whole set', `${hdrA('Shop', 0)}
<div style="position:relative;height:640px;display:flex;gap:4px;overflow:hidden">
  <div class="ph" style="width:420px;flex:none"><img class="prod" src="${A('amara-b2.jpg')}"></div>
  <div class="ph" style="width:420px;flex:none"><img src="${A('girl1-5.jpg')}" style="object-position:50% 25%"><div style="position:absolute;left:20px;bottom:20px;background:var(--ivory);padding:8px 14px" class="xs">Installed · 24″, 6 bundles</div></div>
  <div class="ph" style="width:420px;flex:none"><img src="${A('girl1-3.jpg')}" style="object-position:50% 30%"></div>
  <div class="ph" style="width:420px;flex:none"><img src="${A('amara-cam.jpg')}"></div>
  <div class="row g8" style="position:absolute;right:64px;bottom:24px"><span class="play" style="width:44px;height:44px">${ic('left', 18)}</span><span class="play" style="width:44px;height:44px">${ic('right', 18)}</span></div>
  <div style="position:absolute;left:64px;bottom:28px;width:200px;height:1px;background:rgba(244,241,236,.6)"><div style="width:30%;height:1px;background:var(--cocoa)"></div></div></div>
<div class="row" style="padding:64px 64px 96px;gap:96px">
  <div style="width:480px"><div class="xs muted" style="margin-bottom:16px">Shop / Amara Curls</div><div class="h d1">Amara <em>Curls</em></div><div class="row ac g12" style="margin:12px 0 24px">${stars(13)}<span class="xs muted">4.9 · 128 reviews</span></div><p class="muted">Full, defined curls with plenty of volume. Choose 12″ for a shorter, neater curl or 24″ for a longer, fuller look. Great for boho and French curl styles.</p></div>
  <div style="flex:1"><div class="row jb" style="margin-bottom:24px"><span class="h d3">₦9,000</span><span class="xs muted">or 5 bundles for ₦45,000</span></div>
    <div class="sm" style="margin-bottom:14px">Colour: <span class="muted">30/33</span></div>${swRow(P.amara.shades, 7, 30, 1, [6])}
    <div class="row g48" style="margin-top:28px"><div><div class="sm" style="margin-bottom:14px">Length</div><div class="row g8"><span class="len">12″</span><span class="len on">24″</span></div></div><div><div class="sm" style="margin-bottom:14px">Quantity</div><div class="qty"><span>${ic('minus', 14)}</span><span>5</span><span>${ic('plus', 14)}</span></div></div></div>
    <div class="row g8" style="margin-top:32px"><span class="btn" style="flex:1">Add to cart · ₦45,000</span><span class="len" style="height:48px;min-width:48px;padding:0">${ic('heart', 20)}</span></div></div></div>`);

frame('pdp-sold', 'Product · Sold-out shade · Crossed swatch with inline "Notify me"', `${hdrA('Shop', 0)}
<div class="row" style="padding:48px 64px 72px;gap:64px"><div class="ph" style="width:680px;height:780px;opacity:.75"><img class="prod" src="${A('amara-b6.jpg')}" style="padding:10% 14%"><span class="tag lt" style="top:20px;left:20px">Sold out</span></div>${info({out:1})}</div>`);

frame('pdp-lower', 'Product · Below the fold · Details, the TIARAE note, reviews, you may also like', `<div style="padding:96px 64px">
  <div class="row g96" style="gap:96px">
    <div style="width:520px">${['Description','Hair care instructions','Delivery and returns'].map((x, i) => `<div class="acc">${x}${ic(i === 0 ? 'minus' : 'plus', 16)}</div>${i === 0 ? `<div style="padding:0 0 24px" class="sm muted">Full, defined curls with plenty of volume. Pre-curled, so no hot water setting needed. 24″ length, one bundle per pack. Most full looks need 4 to 6 bundles. Spray with oil sheen before you separate it and braid it in.</div>` : ''}`).join('')}<div class="rule"></div></div>
    <div style="flex:1;background:var(--tint);padding:48px"><div class="h d3" style="margin-bottom:8px">About premium <em>synthetic</em> hair</div><p class="sm muted" style="margin-bottom:32px">Every TIARAE bundle is premium synthetic braiding hair.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px">${[['Light on your head','Lighter than human hair, so a full set stays comfortable.'],['Colour you can trust','The colour you see on the page is the colour you get.'],['Ready to braid','A set texture, so there is no styling needed.'],['Same every order','Each colour and length is the same, order after order.']].map(([h, t]) => `<div><div class="sm" style="color:var(--cocoa);font-weight:400;margin-bottom:6px">${h}</div><div class="sm muted">${t}</div></div>`).join('')}</div></div></div>
  <div style="margin-top:120px" class="row g64">
    <div style="width:280px"><div class="h d2">Reviews</div><div class="row ac g12" style="margin:24px 0 8px"><span class="h" style="font-size:56px">4.9</span>${stars(14)}</div><div class="xs muted" style="margin-bottom:24px">128 reviews</div>
    ${[5, 4, 3, 2, 1].map((n, i) => `<div class="row ac g12 xs" style="margin-bottom:6px"><span style="width:10px">${n}</span><div style="flex:1;height:2px;background:var(--sand)"><div style="height:2px;background:var(--cocoa);width:${[88, 9, 2, 1, 0][i]}%"></div></div></div>`).join('')}<span class="btn o w" style="margin-top:24px">Write a review</span></div>
    <div style="flex:1">${[['Ada O.','Lekki','30/33 · 24″','My braider asked where I got it. No tangling, and the curls held for six weeks.', ''],['Funke B.','Surulere','Black · 12″','Soft and full. Five bundles was exactly enough for medium boho knotless.', null]].map(([n, l, v, t, im]) => `<div style="border-top:1px solid var(--sand);padding:28px 0" class="row g32"><div style="width:160px"><div class="sm">${n}</div><div class="xs muted">${l}</div><div class="xs muted" style="margin-top:8px">${ic('check', 12)} Verified purchase</div></div><div style="flex:1">${stars(12)}<p style="margin:10px 0" class="sm">${t}</p><div class="xs muted">Colour ${v}</div></div>${im ? `<div class="ph" style="width:96px;height:120px"><img src="${A(im)}"></div>` : ''}</div>`).join('')}</div></div>
  <div style="margin-top:120px"><div class="sech"><div class="h d2">You may <em>also</em> like</div></div><div class="row g24">${card('noa', {w:272, h:340})}${card('moriah', {w:272, h:340})}${shadeCard(SHADES[0], {w:272, h:340})}${shadeCard(SHADES[3], {w:272, h:340})}</div></div></div>`);

frame('pdp-bag', 'Product · Added to cart · Slim panel slides in from the right (400 ms)', `${hdrA('Shop', 5)}
<div class="row" style="padding:48px 64px;gap:64px;opacity:.5"><div class="ph" style="width:680px;height:760px"><img class="prod" src="${A('amara-b2.jpg')}"></div>${info()}</div>
<div class="dim"></div>
<div class="drawer" style="width:440px;display:flex;flex-direction:column">
  <div class="row jb ac" style="padding:28px 32px;border-bottom:1px solid var(--sand)"><span class="h d4">Your cart <span class="sm muted">(5)</span></span>${ic('close', 20)}</div>
  <div style="padding:20px 32px;background:var(--tint)"><div class="sm" style="margin-bottom:10px">You're ₦12,000 away from free Lagos delivery</div><div style="height:2px;background:var(--sand)"><div style="height:2px;width:60%;background:var(--cocoa)"></div></div></div>
  <div style="padding:28px 32px;flex:1"><div class="row g16"><div class="ph" style="width:96px;height:120px"><img class="prod" src="${A('amara-b2.jpg')}" style="padding:6px"></div>
    <div style="flex:1"><div class="row jb"><span class="h d5">Amara Curls</span><span class="sm">₦45,000</span></div><div class="xs muted" style="margin:4px 0 16px">Colour 30/33 · 24″</div><div class="row jb ac"><div class="qty" style="height:36px"><span>${ic('minus', 12)}</span><span class="xs">5</span><span>${ic('plus', 12)}</span></div><span class="xs muted" style="text-decoration:underline;text-underline-offset:3px">Remove</span></div></div></div>
    <div style="margin-top:40px"><div class="sm" style="margin-bottom:16px">Finish the look</div><div class="row g12 ac" style="border:1px solid var(--sand);padding:12px"><div style="width:56px;height:56px;background:var(--cocoa)" class="row ac jc">${mono(28, 'ivory')}</div><div style="flex:1"><div class="sm">Gift card</div><div class="xs muted">For your braider, from ₦25,000</div></div><span class="lk" style="font-size:12px">Add</span></div></div></div>
  <div style="padding:24px 32px 32px;border-top:1px solid var(--sand)"><div class="row jb" style="margin-bottom:6px"><span class="sm">Subtotal</span><span class="sm">₦45,000</span></div><div class="xs muted" style="margin-bottom:20px">Delivery and discount codes at checkout</div><span class="btn w">Checkout</span><div class="c" style="margin-top:14px"><span class="lk">View cart</span></div></div></div>`);

// shade comparison (differentiator, lives on the product page)
frame('pdp-compare', 'Product · Compare shades · Every shade side by side in natural light', `${hdrA('Shop', 0)}
<div class="row" style="padding:48px 64px 96px;gap:64px;opacity:.4"><div class="ph" style="width:680px;height:760px"><img class="prod" src="${A('amara-b2.jpg')}" style="padding:10% 14%"></div>${info({})}</div>
<div class="dim"></div>
<div class="drawer" style="width:920px;padding:40px 48px">
  <div class="row jb ac" style="margin-bottom:8px"><div class="h d3">Amara Curls, <em>all shades</em></div>${ic('close', 20)}</div>
  <div class="row jb ac" style="margin-bottom:32px"><p class="sm muted">All shades are photographed in natural light without filters.</p><div class="row" style="border:1px solid var(--sand)"><span class="sm" style="padding:8px 16px;background:var(--cocoa);color:var(--ivory)">Bundle</span><span class="sm" style="padding:8px 16px;color:var(--cocoa)">Installed</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px 12px">${P.amara.shades.map((s, i) => `<div><div class="ph" style="height:230px;background:#F7F5F1;${i === 1 ? 'outline:1px solid var(--cocoa);outline-offset:2px' : ''}"><img class="prod" src="${A(P.amara.imgs[i])}" style="padding:6%"></div><div class="row jb ac" style="margin-top:12px"><span class="row ac g8 sm">${sw(s, '', 12)}Colour ${s}</span>${i === 1 ? `<span class="xs muted">Selected</span>` : `<span class="lk" style="font-size:12px">Choose</span>`}</div></div>`).join('')}
  <div style="background:var(--tint);padding:24px" class="col jb"><div class="sm">Mixing two colours?</div><p class="xs muted">Most 30/33 and 27/30 looks blend two bundles. Oil sheen helps them handle as one.</p><span class="lk" style="font-size:12px">Read the hair guide</span></div></div>
</div>
${note(1, 64, 820, 'Opens from "Compare shades" beside the swatches. Choosing a shade closes the drawer and updates the page. "Installed" swaps every tile to an installed photo once shot.', 380)}`);
