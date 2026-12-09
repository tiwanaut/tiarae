// Shared helpers for the /api functions: database, sessions, passwords, email and settings.
const crypto = require('crypto');
const postgres = require('postgres');

let _sql;
const sql = () => {
  if (!process.env.DATABASE_URL) throw Object.assign(new Error('The database is not connected yet.'), {status: 503});
  return _sql || (_sql = postgres(process.env.DATABASE_URL, {ssl: process.env.DATABASE_SSL === 'off' ? false : 'require', max: 1, idle_timeout: 20}));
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
  copy: {},   // website wording changed in the admin panel: {page: {original: replacement}}
  emails: {}, // email wording changed in the admin panel: {welcome: {subject, body}, newsletter: {subject, body}}
};
const getSettings = async () => {
  const rows = await sql()`select key, value from settings`;
  const out = JSON.parse(JSON.stringify(DEFAULTS));
  for (const r of rows) out[r.key] = r.value;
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

// ---------- email through Resend ----------
const mail = async (to, subject, html) => {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) { console.warn('Email not sent: RESEND_API_KEY or EMAIL_FROM is missing.'); return false; }
  const r = await fetch('https://api.resend.com/emails', {method: 'POST', headers: {Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({from: process.env.EMAIL_FROM, to: [to], subject, html})});
  if (!r.ok) console.error('Resend error', r.status, await r.text());
  return r.ok;
};

// ---------- Paystack ----------
const paystack = async (path, body) => {
  if (!process.env.PAYSTACK_SECRET_KEY) throw fail(503, 'Payments are not connected yet.');
  const r = await fetch('https://api.paystack.co' + path, {method: body ? 'POST' : 'GET', headers: {Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.status) throw fail(502, d.message || 'Paystack could not be reached.');
  return d.data;
};

module.exports = {crypto, sql, CATALOGUE, DEFAULTS, getSettings, setSetting, send, fail, rawBody, clean, isEmail, site, sign, token, readToken, cookies, setCookie, customer, isAdmin, hash, check, mail, paystack};
