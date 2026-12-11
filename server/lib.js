// Shared helpers for the /api functions: database, sessions, passwords, email and settings.
const crypto = require('crypto');
const postgres = require('postgres');

let _sql;
const sql = () => {
  if (!process.env.DATABASE_URL) throw Object.assign(new Error('The database is not connected yet.'), {status: 503});
  return _sql || (_sql = postgres(process.env.DATABASE_URL, {ssl: process.env.DATABASE_SSL === 'off' ? false : 'require', max: 1, idle_timeout: 20, prepare: false}));
};

// ---------- catalogue: what can be bought, used to check every order on the server ----------
const CATALOGUE = {
  amara: {name: 'Amara Curls', shades: ['Black', '30/33', '33', '27/613', '30', '27/30', '4'], lens: ['12″', '24″']},
  noa: {name: 'Noa Straight', shades: ['Black', '27', '30', '4', '33', 'Burgundy'], lens: ['28″']},
  moriah: {name: 'Moriah Wave', shades: ['1B', '33', '613', '30', '30/350'], lens: ['26″']},
};
const DEFAULTS = {
  prices: {amara: {'12″': 7500, '24″': 9000}, noa: {'28″': 14500}, moriah: {'26″': 16500}},
  free: 100000,
  fees: {lagos: 2500, ibadan: 4500},
  soldOut: [],
  discounts: {},
  welcomeCode: '',
  reviewSummary: {rating: '4.8', count: 104},
  todos: [],  // to-do board: [{id, title, note, status, due}]
  copy: {},   // website wording changed in the admin panel: {page: {original: replacement}}
};
const getSettings = async () => {
  const rows = await sql()`select key, value from settings`;
  const out = JSON.parse(JSON.stringify(DEFAULTS));
  for (const r of rows) if (r.key !== 'keys') out[r.key] = r.value;
  return out;
};
const setSetting = (key, value) => sql()`insert into settings (key, value) values (${key}, ${sql().json(value)}) on conflict (key) do update set value = excluded.value`;

// ---------- request and response ----------
const send = (res, status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(body)); };
const fail = (status, message) => Object.assign(new Error(message), {status});
const rawBody = req => new Promise((ok, no) => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => ok(Buffer.concat(c))); req.on('error', no); });
const clean = (v, max = 200) => String(v == null ? '' : v).trim().slice(0, max);
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const site = () => (process.env.SITE_URL || 'https://tiarae.vercel.app').replace(/\/$/, '');

// ---------- signed cookies for customers (ti_s) and the admin panel (ti_a) ----------
const secret = () => { if (!process.env.SESSION_SECRET) throw fail(503, 'SESSION_SECRET is not set.'); return process.env.SESSION_SECRET; };
const sign = v => crypto.createHmac('sha256', secret()).update(v).digest('base64url');
const token = (data, days) => { const v = Buffer.from(JSON.stringify({...data, exp: Date.now() + days * 864e5})).toString('base64url'); return `${v}.${sign(v)}`; };
const readToken = t => { if (!t || !t.includes('.')) return null; const [v, s] = t.split('.');
  const a = Buffer.from(s), b = Buffer.from(sign(v)); if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const d = JSON.parse(Buffer.from(v, 'base64url').toString()); return d.exp > Date.now() ? d : null; };
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(c => c[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));
const setCookie = (res, name, value, days) => res.setHeader('Set-Cookie', `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${Math.round(days * 86400)}`);
const customer = req => readToken(cookies(req).ti_s);
const isAdmin = req => { const t = readToken(cookies(req).ti_a); return !!(t && t.admin); };

// ---------- passwords ----------
const hash = pw => new Promise((ok, no) => { const salt = crypto.randomBytes(16); crypto.scrypt(pw, salt, 64, (e, k) => e ? no(e) : ok(`${salt.toString('hex')}:${k.toString('hex')}`)); });
const check = (pw, stored) => new Promise(ok => { const [s, h] = String(stored).split(':'); if (!s || !h) return ok(false);
  crypto.scrypt(pw, Buffer.from(s, 'hex'), 64, (e, k) => ok(!e && crypto.timingSafeEqual(k, Buffer.from(h, 'hex')))); });

// ---------- account keys ----------
// Each key is read from Vercel's environment variables first, then from the admin panel's Setup page,
// where TIARAE pastes the keys of its own accounts. Keys saved there are encrypted with SESSION_SECRET.
const KEYS = {paystackPublic: 'PAYSTACK_PUBLIC_KEY', paystackSecret: 'PAYSTACK_SECRET_KEY', loopsKey: 'LOOPS_API_KEY', loopsFrom: 'LOOPS_FROM'};
const boxKey = () => crypto.createHash('sha256').update(secret() + ':keys').digest();
const seal = v => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', boxKey(), iv), e = Buffer.concat([c.update(v, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), e].map(b => b.toString('base64url')).join('.'); };
const unseal = v => { try { const [iv, tag, e] = v.split('.').map(x => Buffer.from(x, 'base64url')), d = crypto.createDecipheriv('aes-256-gcm', boxKey(), iv); d.setAuthTag(tag);
  return Buffer.concat([d.update(e), d.final()]).toString('utf8'); } catch (err) { return ''; } };
const savedKeys = async () => { if (!process.env.DATABASE_URL) return {}; const [r] = await sql()`select value from settings where key = 'keys'`; return r ? r.value : {}; };
let _keys = null, _keysAt = 0;
const keys = async () => {
  if (_keys && Date.now() - _keysAt < 30000) return _keys;
  const saved = await savedKeys().catch(() => ({})), out = {};
  for (const [k, env] of Object.entries(KEYS)) out[k] = process.env[env] || (saved[k] ? unseal(saved[k]) : '');
  _keys = out; _keysAt = Date.now(); return out;
};
const saveKeys = async (set, remove) => { const saved = await savedKeys();
  for (const [k, v] of Object.entries(set || {})) if (KEYS[k] && v) saved[k] = seal(v);
  for (const k of remove || []) delete saved[k];
  await setSetting('keys', saved); _keys = null; };
const fromEnv = k => !!process.env[KEYS[k]];

// ---------- Paystack ----------
const paystack = async (path, body) => {
  const {paystackSecret} = await keys();
  if (!paystackSecret) throw fail(503, 'Payments are not connected yet.');
  const r = await fetch('https://api.paystack.co' + path, {method: body ? 'POST' : 'GET', headers: {Authorization: `Bearer ${paystackSecret}`, 'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.status) throw fail(502, d.message || 'Paystack could not be reached.');
  return d.data;
};

// ---------- Loops: the mailing list and every email the site sends ----------
// loopsApi throws with Loops' own message; loops() is the quiet version used for the mailing list
const loopsApi = async (path, method = 'GET', body) => {
  const {loopsKey} = await keys(); if (!loopsKey) throw fail(503, 'Loops is not connected yet. Add the key in Setup.');
  const r = await fetch('https://app.loops.so/api/v1' + path, {method, headers: {Authorization: `Bearer ${loopsKey}`, 'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined}).catch(() => null);
  if (!r) throw fail(502, 'Loops could not be reached.');
  const d = await r.json().catch(() => ({}));
  if (r.status === 401) throw fail(502, 'Loops refused the key, or sending from the admin panel is not turned on for this Loops account.');
  if (!r.ok || d.success === false) throw fail(502, 'Loops: ' + (d.message || (d.error && d.error.message) || r.status));
  return d;
};
const loops = async (path, method = 'GET', body) => {
  const {loopsKey} = await keys(); if (!loopsKey) return null;
  try {
    const r = await fetch('https://app.loops.so/api/v1' + path, {method, headers: {Authorization: `Bearer ${loopsKey}`, 'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
    const d = await r.json().catch(() => ({})); if (!r.ok) console.error('Loops error', r.status, d); return r.ok ? d : null;
  } catch (e) { console.error('Loops error', e.message); return null; }
};

module.exports = {KEYS, keys, saveKeys, fromEnv, loops, loopsApi, crypto, sql, CATALOGUE, DEFAULTS, getSettings, setSetting, send, fail, rawBody, clean, isEmail, site, sign, token, readToken, cookies, setCookie, customer, isAdmin, hash, check, paystack};
