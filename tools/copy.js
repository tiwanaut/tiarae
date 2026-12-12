// Lists every piece of wording on the site, page by page, into copy.json for the admin panel's "Website copy" tab.
// Run from the repository root after python3 tools/build.py:  npm run copy
// It opens each page in a headless browser, so wording drawn by the scripts (product details, captions) is included.
const {chromium} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.webp': 'image/webp'};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p === '/') p = '/home'; if (!path.extname(p)) p += '.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(res);
});

const PAGES = [
  ['index', 'Home', ['']],
  ['shop', 'Shop', ['shop']],
  ['product', 'Product pages', ['product?k=amara', 'product?k=noa', 'product?k=moriah']],
  ['about', 'About', ['about']],
  ['guide', 'Hair guide', ['guide']],
  ['care', 'Customer care', ['care']],
  ['checkout', 'Checkout', ['checkout']],
  ['reset', 'Password reset', ['reset']],
];

// collected in the page: text outside <main> belongs to every page (header, footer and pop-ups)
const collect = () => {
  const norm = t => t.replace(/\s+/g, ' ').trim();
  // left out: figures and names drawn from the shop's data, which have their own tabs (prices, shades, reviews, basket lines)
  const GENERATED = [/^(From )?₦[\d,]+$/, /^Pay ₦/, /₦[\d,]+ away from/, /^(in |Also in )?(Colour \S+|Black|Burgundy|1B)$/, /, \d+ inches$/, /^\d+ shades$/, /from \d+ reviews$/, /^\d+(\.\d)? out of 5/];
  const keep = t => /\p{L}/u.test(t) && !GENERATED.some(r => r.test(t));
  const out = {main: [], all: []}, add = (el, t) => { t = norm(t); if (t && keep(t)) out[el.closest('main') ? 'main' : 'all'].push(t); };
  const skip = el => !el || el.closest('script,style,svg,textarea,noscript,#ticker,#revSum');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => skip(n.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  for (let n; (n = w.nextNode());) add(n.parentElement, n.nodeValue);
  document.querySelectorAll('[placeholder]').forEach(el => { if (!skip(el)) add(el, el.getAttribute('placeholder')); });
  return {title: norm(document.title), ...out};
};

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.route(/\/api\//, r => r.fulfill({status: 404, body: '{}'}));
  await page.goto(base);
  await page.evaluate(() => { localStorage.setItem('tiCart', JSON.stringify([{k: 'amara', s: 'Black', l: '24″', q: 1}])); localStorage.removeItem('tiCopy'); });
  const groups = [], all = [];
  for (const [id, name, urls] of PAGES) {
    const items = [];
    for (const u of urls) {
      await page.goto(base + u); await page.waitForTimeout(600);
      const c = await page.evaluate(collect);
      items.push(c.title, ...c.main); all.push(...c.all);
    }
    groups.push({id, name, items: [...new Set(items)]});
  }
  groups.push({id: 'all', name: 'Every page (header, footer and pop-ups)', items: [...new Set(all)]});
  fs.writeFileSync(path.join(ROOT, 'copy.json'), JSON.stringify({pages: groups}, null, 1) + '\n');
  console.log(groups.map(g => `${g.name}: ${g.items.length}`).join('\n'));
  await browser.close(); server.close();
})();
