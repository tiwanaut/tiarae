// Website photos and videos the admin panel can replace. Only these paths can be replaced. A photo is stored at the
// same size and file type as the original, and a video must be an MP4, so every page layout stays the same.
// Shade photos follow the product catalogue, so a new product or shade appears here once it is in the catalogue.
const L = require('./lib');

const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FILMS = [['amara', 'Boho knotless'], ['moriah', 'Cornrow updo with curls'], ['floor', 'Floor-length knotless'], ['noa', 'Waist-length knotless']];
const list = () => [
  ...Object.entries(L.CATALOGUE).flatMap(([k, c]) => c.shades.map(s => ({path: `assets/p/${k}-${slug(s)}.jpg`, group: c.name, name: s, kind: 'photo'}))),
  ...[1, 2, 3].map(n => ({path: `assets/g/hero-${n}.jpg`, group: 'Home', name: `Banner ${n}`, kind: 'photo'})),
  {path: 'assets/g/amara-cam.jpg', group: 'Home', name: 'Half-up with curly ends', kind: 'photo'},
  ...FILMS.map(([f, n]) => ({path: `assets/film/${f}.mp4`, poster: `assets/film/${f}.jpg`, group: 'Videos', name: n, kind: 'video'}))];
const LIST = list();
const PATHS = new Set(LIST.flatMap(x => x.poster ? [x.path, x.poster] : [x.path]));
const MIME = p => p.endsWith('.png') ? 'image/png' : p.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg';
const LIMIT = p => p.endsWith('.mp4') ? 4.4e6 : 3e6;
const looksRight = (mime, b) => mime === 'image/png' ? b.slice(0, 4).toString('hex') === '89504e47'
  : mime === 'video/mp4' ? b.slice(4, 8).toString() === 'ftyp' : b.slice(0, 3).toString('hex') === 'ffd8ff';

// path -> version, for the shop to swap in replaced files (the images table is created by db/schema.sql)
const versions = async () => { const rows = await L.sql()`select path, (extract(epoch from updated_at) * 1000)::bigint as v from images`;
  return Object.fromEntries(rows.map(r => [r.path, String(r.v)])); };

const save = async (path, data) => {
  if (!PATHS.has(path)) throw L.fail(400, 'That file cannot be replaced.');
  const mime = MIME(path);
  if (!looksRight(mime, data)) throw L.fail(400, mime === 'video/mp4' ? 'Please choose an MP4 video.' : 'Please choose a photo.');
  if (data.length > LIMIT(path)) throw L.fail(400, mime === 'video/mp4' ? 'That video is too large. Please keep it under 4 MB.' : 'That photo is too large.');
  await L.sql()`insert into images (path, mime, data) values (${path}, ${mime}, ${data}) on conflict (path) do update set data = excluded.data, mime = excluded.mime, updated_at = now()`;
  return versions(); };
const restore = async paths => { await L.sql()`delete from images where path = any(${paths.filter(p => PATHS.has(p))})`; return versions(); };

// videos are served in parts when the browser asks, which Safari needs to play them
const serve = async (req, res) => { const p = L.clean(req.query.p, 120);
  if (!PATHS.has(p)) throw L.fail(404, 'Not found.');
  const [r] = await L.sql()`select mime, data from images where path = ${p}`;
  if (!r) { res.statusCode = 302; res.setHeader('Location', '/' + p); res.end(); return null; }
  res.setHeader('Content-Type', r.mime); res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); res.setHeader('Accept-Ranges', 'bytes');
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || ''), n = r.data.length;
  if (m) { const a = m[1] ? +m[1] : n - +m[2], b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    res.statusCode = 206; res.setHeader('Content-Range', `bytes ${a}-${b}/${n}`); res.end(r.data.subarray(a, b + 1)); return null; }
  res.statusCode = 200; res.end(r.data); return null; };

module.exports = {LIST, versions, save, restore, serve};
