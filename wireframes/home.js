// plain portrait (the bow frame is retired)
const portrait = (img, w, h, pos = '50% 25%') => `<div class="ph" style="width:${w}px;height:${h}px;flex:none"><img src="${A(img)}" style="object-position:${pos}"></div>`;
const tri = [['amara-cam.jpg', '50% 30%', 'amara'], ['moriah-cam.jpg', '50% 22%', 'moriah'], ['noa-cam.jpg', '50% 40%', 'noa']];

// ───────── HERO
frame('home-hero-a', 'Home · Hero A · Triptych with floating card, name on hover', `${hdrA()}
<div style="position:relative;height:720px;display:grid;grid-template-columns:repeat(3,1fr)">
  ${tri.map(([im, pos, k], i) => `<div class="ph"><img src="${A(im)}" style="object-position:${pos}${i === 1 ? ';transform:scale(1.03)' : ''}">${i === 1 ? `<div style="position:absolute;left:24px;top:24px;background:var(--ivory);padding:14px 18px" class="row ac g24"><div><div class="name" style="font-family:'Cormorant Garamond';font-size:22px;color:var(--cocoa);line-height:1.1">${P[k].name}</div><div class="xs muted">${P[k].len.replace('″ and ', ' and ').replace('″', ' inch')} from ${P[k].p}</div></div><span class="arrow">Shop</span></div>` : ''}</div>`).join('')}
  <div style="position:absolute;left:50%;bottom:64px;transform:translateX(-50%);background:var(--ivory);padding:48px 56px 44px;width:540px;text-align:center">
    <div class="h d2">Premium synthetic <em>braiding</em> hair</div>
    <p class="sm muted" style="margin:16px auto 28px;max-width:380px">Synthetic braiding hair that is soft to handle and full from root to tip, delivered to your door anywhere in Nigeria.</p>
    <div class="row jc g24 ac"><span class="btn">Shop TIARAE Hair</span><span class="lk">How many bundles do I need?</span></div>
  </div>
  ${note(1, 470, 112, 'Hover a panel: the photo eases to 103% and a small ivory label drops in with the name, length and price. Nothing shows until then.', 260)}
</div>`);

frame('home-hero-a-load', 'Home · Hero A load sequence · Panels reveal top to bottom in turn', `<div style="padding:64px;background:var(--ivory)">
  <div class="row g24">${[[100, 100, 100, 0, '0 ms', 'Header in, panels hidden'], [50, 83, 100, 0, '450 ms', 'Amara opens first'], [0, 22, 56, 0, '1,000 ms', 'Moriah and Noa follow'], [0, 0, 0, 1, '2,100 ms', 'Card rises 16 px and fades in']].map(([a, b, c, card, t, cap]) => `<div style="flex:1">
    <div style="height:300px;border:1px solid var(--sand);position:relative;overflow:hidden;background:var(--ivory)">
      <div style="height:28px;border-bottom:1px solid var(--sand)" class="row ac jc">${logo(12)}</div>
      <div style="position:absolute;top:29px;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr)">${[a, b, c].map((cl, i) => `<div style="overflow:hidden;clip-path:inset(0 0 ${cl}% 0)"><img src="${A(tri[i][0])}" style="object-position:${tri[i][1]}"></div>`).join('')}</div>
      <div style="position:absolute;left:50%;bottom:${card ? 22 : 10}px;transform:translateX(-50%);width:120px;height:58px;background:var(--ivory);opacity:${card}"><div style="height:6px;width:70px;background:var(--champ);margin:16px auto 8px"></div><div style="height:4px;width:50px;background:var(--sand);margin:0 auto"></div></div>
    </div>
    <div class="row jb" style="margin-top:16px"><span class="sm">${cap}</span><span class="xs muted">${t}</span></div></div>`).join('')}</div>
  <p class="xs muted" style="margin-top:32px;max-width:720px">Each panel opens with a clip from top to bottom over 900 ms, starting 300 ms after the last, eased with cubic-bezier(.22,.61,.36,1). Built with GSAP so it runs once on the first visit and is skipped when someone prefers reduced motion.</p>
</div>`);

frame('home-hero-b', 'Home · Hero B · Statement beside two portraits', `${hdrA()}
<div class="row ac" style="height:760px;padding:0 64px 0 120px;gap:80px">
  <div style="flex:1">
    <div class="h" style="font-size:84px">Braiding hair for every <em>occasion</em></div>
    <p class="muted" style="margin:32px 0 40px;max-width:420px">We choose every bundle to be soft, full and easy to braid, and we photograph each shade in natural light so the colour you choose is the colour that arrives.</p>
    <div class="row g24 ac"><span class="btn">Shop TIARAE Hair</span><span class="lk">How many bundles do I need?</span></div>
  </div>
  <div class="row g16" style="align-items:flex-start">${portrait('moriah-cam.jpg', 300, 520, '50% 15%')}<div style="margin-top:96px">${portrait('girl2-1.jpg', 220, 360)}</div></div>
  ${note(1, 1010, 600, 'The smaller portrait moves at 85% of scroll speed, so the two drift apart slightly as the page moves.', 220)}
</div>`);

frame('home-hero-c', 'Home · Hero C · Split with installed film', `${hdrA()}
<div class="row" style="height:720px">
  <div class="col jc" style="width:560px;background:var(--cocoa);padding:0 80px;color:var(--ivory)">
    <div class="h d1" style="color:var(--ivory)">See TIARAE Hair <em>installed</em></div>
    <p class="sm" style="opacity:.82;margin:24px 0 40px;max-width:340px">Watch real installs filmed in natural light and see how each shade and length looks before you order.</p>
    <div class="row g24 ac"><span class="btn iv">Shop TIARAE Hair</span><span class="lk" style="color:var(--ivory)">Watch all films</span></div>
  </div>
  <div class="ph" style="flex:1;position:relative"><img src="${A('girl1-5.jpg')}" style="object-position:50% 30%">
    <div class="row g12" style="position:absolute;right:32px;bottom:32px"><span class="play" style="width:40px;height:40px">${ic('pause', 18)}</span><span class="play" style="width:40px;height:40px">${ic('sound', 18)}</span></div>
    <div style="position:absolute;left:32px;bottom:32px;background:var(--ivory);padding:12px 16px" class="row ac g24"><span class="xs">Amara Curls in Colour 33 at 24 inches</span><span class="lk" style="font-size:12px">Shop this</span></div></div>
</div>`);

frame('home-hero-d', 'Home · Hero D · Texture switcher, hover a name and the image row crossfades', `${hdrA()}
<div style="padding:80px 64px 0;text-align:center">
  <div class="row jc ae" style="gap:56px">
    <span class="h" style="font-size:84px">Amara</span><span class="h" style="font-size:84px;opacity:.28">Noa</span><span class="h" style="font-size:84px;opacity:.28">Moriah</span>
  </div>
  <div class="row jc ac sm" style="margin:16px 0 40px;gap:32px"><span>Defined curls in 12 and 24 inch lengths from ₦7,500</span>${swRow(P.amara.shades, 7, 14)}<span class="lk">Shop Amara Curls</span></div>
</div>
<div class="row" style="height:420px;gap:8px;padding:0 64px">
  <div class="ph" style="flex:1.4"><img src="${A('amara-cam.jpg')}" style="object-position:50% 45%"></div>
  <div class="ph" style="flex:1"><img src="${A('girl2-5.jpg')}" style="object-position:50% 50%"></div>
  <div class="ph" style="flex:1"><img src="${A('girl1-3.jpg')}" style="object-position:50% 30%"></div>
</div>
${note(1, 760, 190, 'Hovering a name crossfades the image row (600 ms) and swaps the detail line. Inactive names sit at 28% opacity.')}`);

// ───────── TEXTURES
frame('home-tex-a', 'Home · Collection A · Three tall cards (Vinty)', `<div class="sec">
  <div class="sech"><div class="h d2">Explore the TIARAE <em>collection</em></div><span class="btn o">Shop all hair</span></div>
  <div class="row g24">${['amara','noa','moriah'].map((k, i) => `<div style="flex:1"><div class="ph hovswap ${i === 1 ? 'hov' : ''}" style="height:540px"><img src="${A(P[k].life)}" style="object-position:50% 25%"><img class="alt" src="${A(P[k].life2)}" style="object-position:50% 30%"></div>
    <div class="h d4" style="margin-top:20px">${P[k].name}</div>
    <p class="sm muted" style="margin:6px 0 16px">${{amara:'Defined curls with plenty of volume in 12 and 24 inch lengths from ₦7,500.', noa:'Sleek straight hair in our longest length of 28 inches for ₦14,500.', moriah:'A soft body wave at 26 inches with a loose and flowing finish for ₦16,500.'}[k]}</p>
    <span class="lk">Shop ${P[k].name}</span></div>`).join('')}</div>
  ${note(1, 520, 300, 'Hover: a second installed photo fades in and the image eases to 103% over 1.2 s.')}
</div>`);

frame('home-tex-b', 'Home · Find your texture B · Comparison band with a shop button per texture', `<div class="sec" style="background:var(--cocoa);color:var(--ivory)">
  <div class="c" style="margin-bottom:64px"><div class="h d2" style="color:var(--ivory)">Find your <em>texture</em></div><p class="sm" style="opacity:.75;margin-top:12px">Compare all three textures side by side to see which suits the style you have in mind.</p></div>
  <div class="row" style="gap:1px;background:rgba(244,241,236,.18)">${['amara','noa','moriah'].map(k => { const p = P[k]; return `<div style="flex:1;background:var(--cocoa);padding:0 40px">
    <div style="height:300px;background:var(--ivory);margin:0 auto 32px;width:240px" class="ph"><img class="prod" src="${A(p.img)}"></div>
    <div class="c"><div class="h d3" style="color:var(--ivory)">${p.name}</div><div class="sm" style="opacity:.75;margin:8px 0 28px">${p.line}</div></div>
    ${[['Best for', k === 'amara' ? 'Boho, French curls' : k === 'noa' ? 'Knotless, straight-backs' : 'Goddess, boho waves'], ['Lengths', p.len], ['Shades', p.shades.length + ' shades'], ['Price', p.price]].map(([a, b]) => `<div class="row jb sm" style="padding:12px 0;border-top:1px solid rgba(244,241,236,.18)"><span style="opacity:.6">${a}</span><span>${b}</span></div>`).join('')}
    <div style="margin-top:32px"><span class="btn iv w">Shop ${p.name}</span></div></div>`; }).join('')}</div>
  <div class="row jc ac g32" style="margin-top:64px"><span class="btn o" style="color:var(--ivory);border-color:var(--ivory)">Shop all hair</span><span class="lk" style="color:var(--ivory)">How many bundles do I need?</span></div>
  ${note(1, 880, 40, 'The shop button is the same component everywhere it appears: full width under each texture here, and on every collection banner.', 300)}
</div>`);

// ───────── BEST SELLERS
frame('home-best-a', 'Home · Our best sellers A · Bundle photography only, one shot per card', `<div class="sec">
  <div class="sech"><div class="h d2">Our best <em>sellers</em></div><div class="row ac g24"><span class="lk">View all</span><div class="row g8"><span class="play" style="width:40px;height:40px;border:1px solid var(--sand);background:none">${ic('left', 18)}</span><span class="play" style="width:40px;height:40px;border:1px solid var(--cocoa);background:none">${ic('right', 18)}</span></div></div></div>
  <div class="row g24">${shadeCard(SHADES[1])}${shadeCard(SHADES[16])}${shadeCard(SHADES[7])}${shadeCard(SHADES[4])}</div>
  ${note(1, 64, 40, 'Every card in the row uses the same studio bundle shot on the warm tint. Installed photos appear only on hover, never side by side with bundles.', 330)}
</div>`);

const mor = P.moriah;
frame('home-best-b', 'Home · Best seller spotlight · Each swatch shows its own photograph', `<div class="row" style="height:760px">
  <div class="col jc" style="flex:1;padding:0 96px">
    <div class="h d1">Moriah <em>Wave</em></div>
    <p class="sm muted" style="margin-top:20px;max-width:420px">Our best-selling texture is a soft body wave with a full look and a loose finish. At 26 inches it gives braids movement without looking messy.</p>
    <div style="margin:36px 0 12px">${swRow(mor.shades, 5, 28, 3)}</div><div class="xs muted" style="margin-bottom:36px">Colour 30</div>
    <div class="row g24 ac"><span class="btn">Shop Moriah Wave</span><span class="sm">₦16,500</span></div>
  </div>
  <div style="width:620px;background:var(--tint);position:relative" class="col">
    <div style="flex:1;position:relative"><img class="prod" src="${A('moriah-b3.jpg')}" style="position:absolute;inset:0;mix-blend-mode:multiply;object-fit:contain;padding:6% 14% 6%"></div>
    <div class="row g8 jc" style="padding:0 0 32px">${mor.shades.map((s, i) => `<div class="c" style="width:76px"><div style="height:76px;background:#F3EEE6;${i === 3 ? 'outline:1px solid var(--cocoa);outline-offset:2px' : ''}"><img src="${A(mor.imgs[i])}" style="object-fit:contain;mix-blend-mode:multiply;padding:6px"></div><div class="xs muted" style="margin-top:6px">${s}</div></div>`).join('')}</div>
  </div>
  ${note(1, 96, 690, 'A swatch crossfades the large photo to that shade\'s own bundle shot (400 ms). Installed photos swap in per shade once they are shot.', 380)}
</div>`);

// ───────── SEE IT INSTALLED
frame('home-installed-a', 'Home · See it installed A · One large film with texture list', `<div class="sec">
  <div class="row g64">
    <div style="width:360px" class="col jb">
      <div><div class="h d2">See it <em>installed</em></div><p class="muted" style="margin:16px 0 40px">Real braids filmed in daylight, so you can judge the shade and length before you buy.</p>
      ${['Amara Curls','Noa Straight','Moriah Wave'].map((x, i) => `<div class="row jb ac" style="padding:20px 0;border-top:1px solid var(--sand);${i === 2 ? 'border-bottom:1px solid var(--sand);' : ''}"><span class="h d4" style="${i ? 'opacity:.35' : ''}">${x}</span>${i === 0 ? `<span class="xs muted">0:24</span>` : ''}</div>`).join('')}</div>
      <div class="row ac g12"><div class="ph" style="width:56px;height:72px"><img class="prod" src="${A('amara-b5.jpg')}"></div><div><div class="sm">Amara Curls in Colour 30 at 12 inches</div><span class="lk">Shop the look</span></div></div>
    </div>
    <div class="ph" style="flex:1;height:720px"><img src="${A('girl2-5.jpg')}" style="object-position:50% 35%"><div style="position:absolute;inset:0" class="row ac jc"><span class="play" style="width:96px;height:96px">${ic('play', 32)}</span></div></div>
  </div></div>`);

frame('home-installed-b', 'Home · See it installed B · Three films, one plays and the others dim', `<div class="sec" style="padding-bottom:200px">
  <div class="sech"><div class="h d2">See it <em>installed</em></div></div>
  <div class="row g24">${[['amara-cam.jpg','Amara Curls in Black at 24 inches','Boho knotless with five bundles, a week after install.'],['install-Noa-1.jpg','Noa Straight in Colour 4 at 28 inches','Waist-length knotless with six bundles.'],['moriah-cam.jpg','Moriah Wave in Colour 30 at 26 inches','Loose boho braids with four bundles.']].map(([im, t, d], i) => `<div style="flex:1;${i === 1 ? '' : 'opacity:.35'};transition:opacity .6s"><div class="ph" style="height:600px"><img src="${A(im)}" style="object-position:50% 30%">${i === 1 ? `<div style="position:absolute;right:16px;top:16px" class="row g8"><span class="play" style="width:40px;height:40px">${ic('pause', 18)}</span><span class="play" style="width:40px;height:40px">${ic('sound', 18)}</span></div><div style="position:absolute;left:16px;right:16px;bottom:16px;height:2px;background:rgba(244,241,236,.4)"><div style="width:38%;height:2px;background:var(--ivory)"></div></div>` : `<div style="position:absolute;inset:0" class="row ac jc"><span class="play" style="width:88px;height:88px">${ic('play', 30)}</span></div>`}</div><div class="row jb" style="margin-top:18px;align-items:baseline;gap:16px"><div><div class="sm" style="color:var(--cocoa)">${t}</div><div class="xs muted" style="margin-top:4px">${d}</div></div><span class="lk">Shop</span></div></div>`).join('')}</div>
  ${note(1, 64, 990, 'Hover or tap plays the film inline and muted, with sound one tap away. The other two fade to 35% until it stops.', 320)}
</div>`);

// ───────── BRAID INSPIRATION
frame('home-inspo', 'Home · Braid inspiration · Swipe row, hair used under each photo', `<div class="sec" style="padding-right:0">
  <div class="sech" style="padding-right:64px"><div class="h d2">Braid <em>inspiration</em></div><span class="lk">See more styles</span></div>
  <div class="row g16">${[['girl2-1.jpg','Moriah Wave in 1B','Four bundles at 26 inches'],['amara-cam.jpg','Amara Curls in Black','Five bundles at 24 inches'],['girl1-5.jpg','Amara Curls in Colour 33','Five bundles at 24 inches'],['install-Noa-2.jpg','Noa Straight in Colour 4','Six bundles at 28 inches'],['moriah-cam.jpg','Moriah Wave in Colour 30','Four bundles at 26 inches']].map(([im, t, t2], i) => `<div style="width:300px;flex:none"><div class="ph" style="height:420px"><img src="${A(im)}" style="object-position:50% 30%${i === 1 ? ';transform:scale(1.03)' : ''}"><div class="heart" style="background:var(--ivory);border-radius:50%">${ic('heart', 16)}</div></div>
    <div class="sm" style="margin-top:14px">${t}</div><div class="xs muted">${t2}</div><div class="row g24" style="margin-top:10px;${i === 1 ? '' : 'opacity:0'}"><span class="lk">Shop the look</span></div></div>`).join('')}</div>
  ${note(1, 400, 40, 'Shop the look appears under a photo on hover, and is always shown on mobile.', 300)}
</div>`);

// ───────── REVIEWS
const rc = (t, by, prod, img) => `<div style="width:340px;flex:none;background:var(--tint);padding:28px 28px 24px">${stars(12)}<p class="sm" style="margin:16px 0 24px;color:var(--ink)">${t}</p><div class="row ac g12">${img ? `<div class="ph" style="width:40px;height:40px"><img src="${A(img)}"></div>` : ''}<div><div class="xs" style="color:var(--cocoa)">${by}</div><div class="xs muted">${prod}</div></div></div></div>`;
const REV = [['My braider asked where I got it. No tangling, and the curls held for six weeks.','Ada O., Lekki','Amara Curls in 30/33','girl1-3.jpg'],['Exactly the shade in the photos. First time that has happened to me online.','Tolu A., Yaba','Noa Straight in Colour 4','noa-cam.jpg'],['Light on my head, and it still looked fresh at week five.','Chioma E., Ikeja','Moriah Wave in Colour 30','moriah-cam.jpg'],['Arrived the next morning, just in time for my appointment.','Bisi K., Surulere','Amara Curls in Black',''],['It was so easy to install that my braider finished an hour early.','Ngozi U., Ajah','Noa Straight in Black','install-Noa.jpg'],['I have reordered three times. Same quality every time.','Funmi B., Gbagada','Moriah Wave in 1B','']];
frame('home-reviews-a', 'Home · Reviews A · Review cards on a slow ticker', `<div class="sec" style="padding-left:0;padding-right:0">
  <div class="sech" style="padding:0 64px"><div class="h d2">Loved by our <em>customers</em></div><div class="row ac g12">${stars(13)}<span class="sm">4.9 out of 5 from 283 reviews</span><span class="lk" style="margin-left:16px">Read all</span></div></div>
  <div class="row g16" style="transform:translateX(-120px)">${REV.map(r => rc(...r)).join('')}</div>
  ${note(1, 64, 470, 'The row drifts left at 30 px a second and loops without a seam. It pauses on hover, and can be dragged.', 320)}
</div>`);

frame('home-reviews-b', 'Home · Reviews B · Three cards with arrows', `<div class="sec">
  <div class="sech"><div class="h d2">Loved by our <em>customers</em></div><div class="row ac g24"><span class="sm muted">4.9 out of 5 from 283 reviews</span><div class="row g8"><span class="play" style="width:40px;height:40px;border:1px solid var(--sand);background:none">${ic('left', 18)}</span><span class="play" style="width:40px;height:40px;border:1px solid var(--cocoa);background:none">${ic('right', 18)}</span></div></div></div>
  <div class="row g16">${REV.slice(0, 3).map(r => rc(...r).replace('width:340px;flex:none', 'flex:1')).join('')}</div></div>`);

// ───────── STANDARD (stacked photo cards, parallax)
const STD = [['Worth the sit','The hair should be worth every hour in the chair.','girl3-3.jpg','50% 30%'],['Nothing lost on the way','The shade you choose on screen is the shade that arrives.','install-Noa-4.jpg','50% 35%'],['Priced to come back','Fair prices and the same hair with every order.','girl2-1.jpg','50% 30%']];
frame('home-standard', 'Home · The TIARAE standard · Photo cards that stack as you scroll', `<div class="sec row" style="gap:96px;align-items:flex-start">
  <div style="width:340px;padding-top:56px"><div class="h d2">The TIARAE <em>standard</em></div><p class="muted" style="margin:16px 0 32px">Three promises behind every bundle we sell.</p><span class="lk">Read our story</span></div>
  <div style="flex:1;position:relative;height:700px">${STD.map(([h, t, im, pos], i) => `<div class="ph" style="position:absolute;left:${(2 - i) * 24}px;right:${(2 - i) * 24}px;top:${i * 16}px;height:640px;z-index:${i};background:${['var(--champ)','var(--sand)','var(--tint)'][i]}">${i === 2 ? `<img src="${A(im)}" style="object-position:${pos}">` : ''}${i === 2 ? `<div style="position:absolute;left:32px;bottom:32px;background:var(--ivory);padding:28px 32px;width:360px"><div class="h d4">${h}</div><p class="sm muted" style="margin-top:8px">${t}</p></div>` : ''}</div>`).join('')}</div>
  ${note(1, 64, 640, 'Each card pins and the next slides up over it, leaving a thin edge of the cards behind. The photo inside moves a little slower than the card.', 320)}
</div>`);

// ───────── SERVICE STRIP (replaces the delivery section)
frame('home-delivery', 'Home · Service strip · Delivery and help in one quiet row', `<div style="padding:64px;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand)"><div class="row" style="gap:64px">${[['truck','Next-day delivery in Lagos','Order by 2pm'],['clock','Nationwide in 2 to 5 days','Tracked to your door'],['chat','Help on Instagram and WhatsApp','Message @tiaraehairco']].map(([icn, a, b]) => `<div class="row g16" style="flex:1;align-items:flex-start">${ic(icn, 22)}<div><div class="sm" style="color:var(--cocoa)">${a}</div><div class="xs muted" style="margin-top:2px">${b}</div></div></div>`).join('')}</div>
  </div><div style="padding:16px 64px 32px"><div class="note" data-n="1" style="position:relative;display:inline-block;max-width:460px">Times are placeholders for TIARAE to confirm. Delivery to a braider or a collection point is offered at checkout.</div></div>`);

// ───────── INSTAGRAM + NEWSLETTER
frame('home-insta', "Home · You're in good company · Six hand-picked Instagram photos", `<div class="sec" style="padding-left:0;padding-right:0;padding-bottom:0">
  <div class="sech" style="padding:0 64px"><div><div class="h d2">You're in good <em>company</em></div><p class="muted" style="margin-top:12px">Tag @tiaraehairco to be featured.</p></div><span class="btn o">Follow @tiaraehairco</span></div>
  <div class="row" style="gap:2px">${['girl2-1.jpg','girl1-5.jpg','girl3-3.jpg','amara-cam.jpg','girl4-5.jpg','install-Noa-4.jpg'].map((im, i) => `<div class="ph" style="flex:1;height:213px"><img src="${A(im)}" style="object-position:50% 30%${i === 2 ? ';transform:scale(1.04)' : ''}"></div>`).join('')}</div></div>`);

const NEWS_P = 'New shades, restocks and offers, straight to your inbox.';
frame('home-news-a', 'Home · Newsletter A · Quiet centred signup, cocoa footer', `<div class="sec c" style="padding:120px 64px">
  <div class="h d2">Sign up for restocks <em>and offers</em></div>
  <div class="row jc" style="margin-top:40px"><div class="row" style="width:480px;border-bottom:1px solid var(--cocoa);padding-bottom:14px"><span class="sm taupe" style="flex:1;text-align:left">Email address</span><span class="sm" style="color:var(--cocoa)">Join</span></div></div></div>
  ${footA()}`);

// ───────── POPUPS / OVERLAYS
const homeBg = () => `${hdrA()}<div style="position:relative;height:720px;display:grid;grid-template-columns:repeat(3,1fr)">${tri.map(([im, pos]) => `<div class="ph"><img src="${A(im)}" style="object-position:${pos}"></div>`).join('')}</div>`;
frame('pop-news-a', 'Pop-up · Newsletter A · On first visit and on exit intent', `${homeBg()}<div class="dim"></div>
<div style="position:absolute;z-index:6;left:50%;top:50%;transform:translate(-50%,-46%);background:var(--ivory);width:520px;padding:64px 64px 48px" class="c">
  <div style="position:absolute;top:20px;right:20px">${ic('close', 20)}</div>
  <div class="h d2">10% off your <em>first</em> order</div>
  <p class="sm muted" style="margin:16px 0 32px">Sign up for restocks and offers.</p>
  <div class="col g8"><div class="input">Email address</div><span class="btn w" style="margin-top:8px">Sign up</span></div>
  <div style="margin-top:20px"><span class="xs muted" style="text-decoration:underline;text-underline-offset:4px">No, thanks</span></div></div>
  ${note(1, 64, 820, 'Shows 6 s into the first visit, or when the pointer heads for the tab bar. Once closed, it stays away for 30 days. The offer is a placeholder.', 400)}`);

frame('pop-news-b', 'Pop-up · Newsletter B · Corner card, slides up (less intrusive)', `${homeBg()}
<div style="position:absolute;z-index:6;left:32px;bottom:32px;background:var(--ivory);width:360px;display:flex;border:1px solid var(--sand)">
  <div style="flex:1;padding:24px;position:relative"><div style="position:absolute;top:14px;right:14px">${ic('close', 16)}</div>
    <div class="h d4">10% off your <em>first</em> order</div><p class="xs muted" style="margin:8px 0 16px">Sign up for restocks and offers.</p>
    <div class="row" style="border-bottom:1px solid var(--cocoa);padding-bottom:8px"><span class="xs taupe" style="flex:1">Email address</span><span class="xs" style="color:var(--cocoa)">Sign up</span></div></div></div>`);

// bundle finder as a modal (differentiator, now on demand)
const STY = ['Boho knotless','French curls','Knotless','Straight-back','Goddess braids'];
frame('pop-finder-a', 'Pop-up · Bundle finder, step 1 · Opens from any "How many bundles do I need?" link', `${homeBg()}<div class="dim"></div>
<div style="position:absolute;z-index:6;left:50%;top:50%;transform:translate(-50%,-46%);background:var(--ivory);width:720px;padding:48px 56px">
  <div class="row jb ac" style="margin-bottom:8px"><div class="h d3">How many bundles <em>do I need?</em></div>${ic('close', 20)}</div>
  <p class="sm muted" style="margin-bottom:36px">Fill in the details below to see how many bundles you need.</p>
  <div class="sm" style="margin-bottom:12px">Style</div><div class="row g8" style="flex-wrap:wrap;margin-bottom:28px">${STY.map((x, i) => `<span class="chip ${i === 0 ? 'on' : ''}">${x}</span>`).join('')}</div>
  <div class="sm" style="margin-bottom:12px">Length</div><div class="row g8" style="margin-bottom:28px">${['Shoulder','Mid-back','Waist','Bum'].map((x, i) => `<span class="chip ${i === 2 ? 'on' : ''}">${x}</span>`).join('')}</div>
  <div class="sm" style="margin-bottom:12px">Texture</div><div class="row g8" style="margin-bottom:40px">${['amara','noa','moriah'].map((k, i) => `<div class="row ac g12" style="flex:1;border:1px solid ${i === 0 ? 'var(--cocoa)' : 'var(--sand)'};padding:8px 12px 8px 8px"><div class="ph" style="width:40px;height:48px"><img class="prod" src="${A(P[k].img)}" style="padding:2px"></div><span class="sm">${P[k].name}</span></div>`).join('')}</div>
  <span class="btn w">See how many I need</span></div>
  ${note(1, 64, 820, 'Opens from the hero, collection pages, the product page and the FAQs.', 300)}`);

frame('pop-finder-b', 'Pop-up · Bundle finder, step 2 · Result with an email option (lead capture)', `${homeBg()}<div class="dim"></div>
<div style="position:absolute;z-index:6;left:50%;top:50%;transform:translate(-50%,-46%);background:var(--ivory);width:720px;padding:48px 56px">
  <div class="row jb ac" style="margin-bottom:32px"><span class="row ac g8 sm muted">${ic('left', 16)} Back</span>${ic('close', 20)}</div>
  <div class="row g32 ac"><div class="ph" style="width:140px;height:170px"><img class="prod" src="${A('amara-b2.jpg')}"></div>
    <div style="flex:1"><div class="sm muted">For waist-length boho knotless</div><div class="h" style="font-size:56px;margin:4px 0 8px">5 <em>bundles</em></div><div class="sm">Amara Curls at 24 inches for ₦45,000</div>
    <div class="row ac g8" style="margin-top:16px"><span class="xs muted" style="margin-right:4px">Shade</span>${swRow(P.amara.shades, 7, 18, 1)}</div></div></div>
  <span class="btn w" style="margin-top:32px">Add all 5 to bag</span>
  <div style="margin-top:32px;padding-top:28px;border-top:1px solid var(--sand)"><div class="sm" style="margin-bottom:14px">Email me this list with 10% off</div>
  <div class="row g8"><div class="input" style="flex:1;height:44px">Email address</div><span class="btn o sm" style="height:44px">Send</span></div></div></div>`);

frame('pop-wish', 'Pop-up · Wishlist saved · Toast under the heart icon', `${hdrA('Shop')}
<div class="row g24" style="padding:48px 64px;opacity:.55">${card('amara', {fav:1})}${card('noa')}${card('moriah')}${shadeCard(SHADES[4])}</div>
<div style="position:absolute;z-index:6;right:96px;top:100px;width:340px;background:var(--ivory);border:1px solid var(--sand)">
  <div style="position:absolute;top:-6px;right:66px;width:11px;height:11px;background:var(--ivory);border-left:1px solid var(--sand);border-top:1px solid var(--sand);transform:rotate(45deg)"></div>
  <div class="row g16" style="padding:20px"><div class="ph" style="width:64px;height:80px"><img class="prod" src="${A('amara-b2.jpg')}"></div><div style="flex:1"><div class="row ac g8 sm">${ic('check', 16)} Saved to your wishlist</div><div class="sm muted" style="margin:4px 0 12px">Amara Curls in Colour 30/33</div><span class="lk">View wishlist (3)</span></div></div></div>`);

frame('nav-search', 'Navigation · Search overlay · Matches names and shade words', `${bar()}<div style="background:var(--ivory);padding:32px 64px 56px;border-bottom:1px solid var(--sand)">
  <div class="row ac g16" style="border-bottom:1px solid var(--cocoa);padding-bottom:16px">${ic('search', 22)}<span class="h d3" style="flex:1">brown<span style="border-left:1px solid var(--cocoa);margin-left:2px"></span></span><span class="sm muted">Close</span></div>
  <div class="row g64" style="margin-top:40px">
    <div style="width:240px"><div class="sm muted" style="margin-bottom:16px">Shades</div>${[['30','Colour 30'],['4','Colour 4'],['27/30','Colour 27/30'],['33','Colour 33']].map(([c, x]) => `<div class="row ac g12 sm" style="margin-bottom:14px">${sw(c, '', 14)}<span>${x}</span></div>`).join('')}</div>
    <div class="row g24" style="flex:1">${shadeCard(SHADES[4], {w:230, h:270})}${shadeCard(SHADES[10], {w:230, h:270})}${shadeCard(SHADES[16], {w:230, h:270})}</div></div></div>
<div style="height:200px;background:rgba(34,25,20,.28)"></div>
${note(1, 64, 640, 'Each shade is tagged with plain colour words, so brown, blonde, red or burgundy return the matching shades across all three textures.', 360)}`);
//ZZEND
