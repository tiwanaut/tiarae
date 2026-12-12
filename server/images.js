// Website photos the admin panel can replace. Only these paths can be replaced, and a replacement is
// stored in the database at the same size and file type as the original, so every page layout stays the same.
const L = require('./lib');

const SHADES = {
  'Amara Curls': [['Black', 'amara-black'], ['30/33', 'amara-30-33'], ['33', 'amara-33'], ['27/613', 'amara-27-613'], ['30', 'amara-30'], ['27/30', 'amara-27-30'], ['4', 'amara-4']],
  'Noa Straight': [['Black', 'noa-black'], ['27', 'noa-27'], ['30', 'noa-30'], ['4', 'noa-4'], ['33', 'noa-33'], ['Burgundy', 'noa-burgundy']],
  'Moriah Wave': [['1B', 'moriah-1b'], ['33', 'moriah-33'], ['613', 'moriah-613'], ['30', 'moriah-30'], ['30/350', 'moriah-30-350']]};
const LIST = [
  ...Object.entries(SHADES).flatMap(([name, list]) => list.map(([s, f]) => ({path: `assets/p/${f}.jpg`, group: name, name: s}))),
  ...[1, 2, 3].map(n => ({path: `assets/g/hero-${n}.jpg`, group: 'Home', name: `Banner ${n}`})),
  {path: 'assets/g/amara-cam.jpg', group: 'Home', name: 'Half-up with curly ends'}];
const PATHS = new Set(LIST.map(x => x.path));
const MIME = p => p.endsWith('.png') ? 'image/png' : 'image/jpeg';

let ready;
const ensure = () => ready || (ready = L.sql()`create table if not exists images (path text primary key, mime text not null, data bytea not null, updated_at timestamptz not null default now())`
  .then(() => L.sql()`alter table images enable row level security`).catch(e => { ready = null; throw e; }));

// path -> version, for the shop to swap in replaced photos
const versions = async () => { await ensure(); const rows = await L.sql()`select path, (extract(epoch from updated_at) * 1000)::bigint as v from images`;
  return Object.fromEntries(rows.map(r => [r.path, String(r.v)])); };

const save = async (path, base64) => {
  if (!PATHS.has(path)) throw L.fail(400, 'That photo cannot be replaced.');
  const data = Buffer.from(String(base64 || ''), 'base64'), mime = MIME(path);
  const ok = mime === 'image/png' ? data.slice(0, 4).toString('hex') === '89504e47' : data.slice(0, 3).toString('hex') === 'ffd8ff';
  if (!ok) throw L.fail(400, 'Please choose a photo.');
  if (data.length > 3e6) throw L.fail(400, 'That photo is too large.');
  await ensure();
  await L.sql()`insert into images (path, mime, data) values (${path}, ${mime}, ${data}) on conflict (path) do update set data = excluded.data, mime = excluded.mime, updated_at = now()`;
  return versions(); };
const restore = async path => { await ensure(); await L.sql()`delete from images where path = ${path}`; return versions(); };

const serve = async (req, res) => { const p = L.clean(req.query.p, 120);
  if (!PATHS.has(p)) throw L.fail(404, 'Not found.');
  await ensure(); const [r] = await L.sql()`select mime, data from images where path = ${p}`;
  if (!r) { res.statusCode = 302; res.setHeader('Location', '/' + p); res.end(); return null; }
  res.statusCode = 200; res.setHeader('Content-Type', r.mime); res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); res.end(r.data); return null; };

module.exports = {LIST, versions, save, restore, serve};
