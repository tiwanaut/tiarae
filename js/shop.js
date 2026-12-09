(() => {
const {$, $$, SH, P, TONE, shadeCard, reveal} = TI;
const st = {tex:new URLSearchParams(location.search).get('t') || 'all', tone:'all', sort:'feat'};
const FEAT = [1, 8, 15, 0, 16, 3, 10, 6, 13, 2, 7, 17, 4, 9, 14, 5, 11, 12];
const grid = $('#shopGrid');
const render = () => {
  let list = FEAT.map(i => SH[i]).filter(Boolean).filter(x => (st.tex === 'all' || x.k === st.tex) && (st.tone === 'all' || TONE[x.s] === st.tone));
  if (st.sort !== 'feat') list = list.slice().sort((a, b) => (P[a.k].from - P[b.k].from) * (st.sort === 'low' ? 1 : -1));
  $('#shopN').textContent = `${list.length} ${list.length === 1 ? 'shade' : 'shades'}`;
  grid.classList.add('swap');
  setTimeout(() => { grid.innerHTML = list.length ? list.map(x => shadeCard(x, 'glow')).join('') : `<div class="empty"><p class="serif d3">No shades match</p><button class="lk" id="shopReset">Show all shades</button></div>`;
    $$('.sc', grid).forEach(c => c.dataset.step = 70); grid.classList.remove('swap'); reveal(grid); }, 220); };
$$('#shopTex [data-v]').forEach(b => { b.setAttribute('aria-selected', b.dataset.v === st.tex); b.addEventListener('click', () => { st.tex = b.dataset.v; $$('#shopTex [data-v]').forEach(x => x.setAttribute('aria-selected', x === b)); render(); }); });
$$('#shopTone [data-v]').forEach(b => b.addEventListener('click', () => { st.tone = b.dataset.v; $$('#shopTone [data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
$('#shopSort').addEventListener('change', e => { st.sort = e.target.value; render(); });
grid.addEventListener('click', e => { if (e.target.id !== 'shopReset') return; st.tex = 'all'; st.tone = 'all'; $$('#shopTex [data-v]').forEach(x => x.setAttribute('aria-selected', x.dataset.v === 'all')); $$('#shopTone [data-v]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === 'all')); render(); });
render(); document.addEventListener('ti:config', render);
})();
