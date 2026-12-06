// ───────── SHOP
const filterCol = (open = {}) => `<div style="width:216px;flex:none">
  ${[['Texture', ['Amara Curls','Noa Straight','Moriah Wave']], ['Colour', null], ['Length', ['12″','24″','26″','28″']], ['Price', ['Under ₦10,000','₦10,000 to ₦15,000','Over ₦15,000']]].map(([h, l]) => `<div style="border-top:1px solid var(--sand);padding:18px 0 ${l || h === 'Colour' ? 20 : 18}px"><div class="row jb ac sm" style="color:var(--cocoa);font-weight:400;margin-bottom:14px">${h}${ic('minus', 16)}</div>
  ${h === 'Colour' ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 8px">${['Black','1B','4','27','30','33','613','27/613','30/33','27/30','30/350','Burgundy'].map((c, i) => `<div class="row ac g8 xs" style="${i === 4 ? 'color:var(--cocoa);font-weight:400' : ''}">${sw(c, i === 4 ? 'sel' : '', 14)} ${c}</div>`).join('')}</div>` :
  l.map((x, i) => `<div class="row ac g12 sm" style="margin-bottom:8px"><span style="width:14px;height:14px;border:1px solid ${(h === 'Texture' && i === 0) ? 'var(--cocoa);background:var(--cocoa)' : 'var(--taupe)'};display:inline-flex;align-items:center;justify-content:center">${(h === 'Texture' && i === 0) ? ic('check', 12, '#F4F1EC') : ''}</span>${x}</div>`).join('')}</div>`).join('')}</div>`;
const toolbar = (n, tags = []) => `<div class="row jb ac" style="padding:16px 0;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand);margin-bottom:${tags.length ? 16 : 40}px">
  <div class="row ac g24"><span class="row ac g8 sm" style="color:var(--cocoa)">${ic('filter', 18)} Filter</span><span class="sm muted">${n} products</span></div>
  <span class="row ac g8 sm">Sort by: <span style="color:var(--cocoa)">Best selling</span>${ic('down', 16)}</span></div>
  ${tags.length ? `<div class="row g8 ac" style="margin-bottom:40px">${tags.map(t => `<span class="chip on">${t} ${ic('close', 12)}</span>`).join('')}<span class="xs lk" style="margin-left:8px;font-size:12px">Clear all</span></div>` : ''}`;

frame('shop-a', 'Shop · Collection A · Brief layout: banner, filters left, one card per texture', `${hdrA('Shop')}
<div class="row" style="height:280px"><div class="col jc" style="flex:1;padding:0 64px"><div class="lbl" style="margin-bottom:12px">Shop / All collections</div><div class="h d2">Shop <em>all</em></div><p class="muted" style="margin-top:12px;max-width:420px">Most full looks need 4 to 6 bundles. The bundle finder works out the exact number for your style.</p></div><div class="ph" style="width:560px"><img src="${A('girl2-1.jpg')}" style="object-position:50% 22%"></div></div>
<div style="padding:40px 64px 96px">${toolbar(3, ['Amara Curls','Colour 30'])}
<div class="row g48">${filterCol()}<div class="row g24" style="flex:1;flex-wrap:wrap">${card('amara', {w:280, h:400, sel:4})}${card('noa', {w:280, h:400, hov:1, sel:2})}${card('moriah', {w:280, h:400, sel:3})}</div></div></div>
${note(1, 640, 560, 'Swatches on the card switch the bundle photo in place. Choosing Colour 30 in the filter pre-selects it on every card.', 240)}`);

frame('shop-b', 'Shop · Collection B · One card per shade, four across, filters in a drawer', `${hdrA('Shop')}
<div class="c" style="padding:72px 64px 48px"><div class="h d1">Shop <em>all</em></div><p class="muted" style="margin:16px auto 0;max-width:480px">Most full looks need 4 to 6 bundles.</p><p style="margin-top:12px"><span class="lk">How many bundles do I need?</span></p></div>
<div style="padding:0 64px 96px">
<div class="row g8 jc" style="margin-bottom:40px">${['All','Amara Curls','Noa Straight','Moriah Wave','Best sellers'].map((x, i) => `<span class="chip ${i === 0 ? 'on' : ''}">${x}</span>`).join('')}</div>
${toolbar(18)}
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:48px 24px">${[SHADES[1], SHADES[8], SHADES[15], SHADES[0], SHADES[16], SHADES[3], SHADES[10], SHADES[6]].map((s, i) => shadeCard(s, {w:272, h:360, tag: i === 0 ? 'Best seller' : i === 4 ? 'New shade' : '', out: i === 6, hov: i === 2})).join('')}</div></div>`);

frame('shop-c', 'Shop · Collection C · Amara Curls page with shade strip and editorial break', `${hdrA('Shop')}
<div class="row" style="height:440px"><div class="ph" style="flex:1"><img src="${A('amara-cam.jpg')}" style="object-position:50% 40%"></div>
<div class="col jc" style="width:600px;padding:0 80px"><div class="lbl" style="margin-bottom:16px">Shop / Amara Curls</div><div class="h d1">Amara <em>Curls</em></div><p class="muted" style="margin:16px 0 24px">Full, defined curls with plenty of volume. 12″ for a neater curl, 24″ for a fuller look.</p>
<div class="row g32 sm"><div><div class="muted xs">From</div>₦7,500</div><div><div class="muted xs">Lengths</div>12″ · 24″</div><div><div class="muted xs">Full look</div>4 to 6 bundles</div></div></div></div>
<div style="padding:48px 64px 96px">
<div class="row jb ac" style="margin-bottom:32px"><div class="row ac g16">${P.amara.shades.map((s, i) => `<div class="col ac g8" style="width:64px">${sw(s, i === 0 ? 'sel' : '', 32)}<span class="xs ${i === 0 ? '' : 'muted'}">${s}</span></div>`).join('')}</div><span class="row ac g8 sm">Sort by: <span style="color:var(--cocoa)">Best selling</span>${ic('down', 16)}</span></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:48px 24px">${SHADES.slice(0, 3).map(s => shadeCard(s, {w:272, h:360})).join('')}
<div class="ph" style="grid-row:span 2;height:auto;position:relative"><img src="${A('girl1-5.jpg')}" style="object-position:50% 30%"><div style="position:absolute;left:16px;right:16px;bottom:16px;background:var(--ivory);padding:20px"><div class="h d4">Styled in <em>30/33</em></div><div class="xs muted" style="margin:4px 0 12px">Amara Curls 24″ · 6 bundles</div><span class="lk">Shop the look</span></div></div>
${SHADES.slice(3, 6).map((s, i) => shadeCard(s, {w:272, h:360, out: i === 2})).join('')}</div></div>`);

frame('shop-drawer', 'Shop · Filter drawer · Slides in from the left (desktop B)', `${hdrA('Shop')}<div style="padding:48px 64px;opacity:.5"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px">${SHADES.slice(0, 4).map(s => shadeCard(s, {w:272, h:360})).join('')}</div></div>
<div class="dim"></div>
<div style="position:absolute;left:0;top:0;bottom:0;width:420px;background:var(--ivory);z-index:10;padding:32px 40px;display:flex;flex-direction:column">
  <div class="row jb ac" style="margin-bottom:24px"><span class="h d3">Filter</span>${ic('close', 22)}</div>
  <div style="flex:1">${filterCol().replace('width:216px', 'width:100%')}</div>
  <div class="row g8"><span class="btn o" style="flex:1">Clear</span><span class="btn" style="flex:2">Show 7 products</span></div></div>`);

frame('shop-states', 'Shop · Product card states · Default, hover, quick add, wishlisted, sold out', `<div class="sec" style="padding:72px 64px">
<div class="row g24">${[['Default', card('amara', {w:224, h:300})], ['Hover: installed photo', card('noa', {w:224, h:300, hov:1})], ['Hover: quick add', card('amara', {w:224, h:300, quick:1, img:'amara-b5.jpg'})], ['Wishlisted', card('moriah', {w:224, h:300, fav:1})], ['Sold out', card('noa', {w:224, h:300, out:1, img:'noa-b6.jpg', shade:'Burgundy'})]].map(([t, h]) => `<div><div class="xs muted" style="margin-bottom:16px">${t}</div>${h}</div>`).join('')}</div>
<div class="row g48" style="margin-top:64px;padding-top:32px;border-top:1px solid var(--sand)">
  <div><div class="xs muted" style="margin-bottom:12px">Buttons · rest, hover</div><div class="row g12"><span class="btn">Add to bag</span><span class="btn hov">Add to bag</span><span class="btn o">Follow us</span><span class="btn o hov">Follow us</span></div></div>
  <div><div class="xs muted" style="margin-bottom:12px">Swatches · rest, selected, sold out, mixed</div><div class="row g16 ac">${sw('30', '', 28)}${sw('30', 'sel', 28)}${sw('Burgundy', 'out', 28)}${sw('27/613', '', 28)}${sw('30/350', '', 28)}</div></div>
  <div><div class="xs muted" style="margin-bottom:12px">Length</div><div class="row g8"><span class="len on">24″</span><span class="len">12″</span></div></div></div></div>`);

frame('shop-quick', 'Shop · Quick view · Choose shade, length and add without leaving the grid', `${hdrA('Shop')}<div style="padding:48px 64px;opacity:.5"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px">${SHADES.slice(0, 4).map(s => shadeCard(s, {w:272, h:420})).join('')}</div></div><div class="dim"></div>
<div style="position:absolute;z-index:6;left:50%;top:50%;transform:translate(-50%,-44%);width:880px;background:var(--ivory);display:flex">
  <div class="ph" style="width:400px;height:540px"><img class="prod" src="${A('amara-b2.jpg')}"><div class="dots" style="position:absolute;bottom:20px;left:0;right:0"><i class="on"></i><i></i><i></i><i></i></div></div>
  <div style="flex:1;padding:48px 48px 40px;position:relative"><div style="position:absolute;top:20px;right:20px">${ic('close', 20)}</div>
    <div class="row ac g8 xs muted">${stars(11)} 4.9 · 128 reviews</div><div class="h d2" style="margin:8px 0 4px">Amara Curls</div><div class="sm" style="margin-bottom:24px">₦9,000</div>
    <div class="sm" style="margin-bottom:12px">Colour: <span class="muted">30/33</span></div>${swRow(P.amara.shades, 7, 26, 1, [6])}
    <div class="sm" style="margin:24px 0 12px">Length</div><div class="row g8"><span class="len">12″</span><span class="len on">24″</span></div>
    <div class="row g8" style="margin-top:32px"><div class="qty"><span>${ic('minus', 14)}</span><span>5</span><span>${ic('plus', 14)}</span></div><span class="btn" style="flex:1">Add to bag · ₦45,000</span></div>
    <div style="margin-top:20px"><span class="lk">View full details</span></div></div></div>`);

frame('shop-gift', 'Shop · Gift cards', `${hdrA('Shop')}
<div class="row" style="padding:96px 64px;gap:96px">
  <div style="flex:1;background:var(--cocoa);height:440px;display:flex;align-items:center;justify-content:center;position:relative">${logo(64, 'ivory')}<div style="position:absolute;left:32px;bottom:28px;color:var(--ivory)" class="sm">Gift card</div><div style="position:absolute;right:32px;bottom:28px;color:var(--ivory)" class="h d3">₦50,000</div></div>
  <div style="width:460px"><div class="lbl" style="margin-bottom:12px">Shop / Gift cards</div><div class="h d2">The TIARAE <em>gift card</em></div><p class="muted" style="margin:16px 0 32px">Emailed with our logo and your message. Use it on any texture, any shade.</p>
  <div class="sm" style="margin-bottom:12px">Amount</div><div class="row g8" style="margin-bottom:24px">${['₦25,000','₦50,000','₦75,000','Custom'].map((x, i) => `<span class="len ${i === 1 ? 'on' : ''}">${x}</span>`).join('')}</div>
  <div class="col g8"><div class="input">Recipient's email</div><div class="input" style="height:96px;align-items:flex-start;padding-top:14px">Your message</div><div class="input">Send on: today</div></div>
  <span class="btn w" style="margin-top:24px">Add to bag</span></div></div>`);
