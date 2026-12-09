// Creates the tables and the starting reviews. Usage: DATABASE_URL=... npm run db:setup
const fs = require('fs'), path = require('path'), postgres = require('postgres');
if (!process.env.DATABASE_URL) { console.error('Set DATABASE_URL first.'); process.exit(1); }
const sql = postgres(process.env.DATABASE_URL, {ssl: process.env.DATABASE_SSL === 'off' ? false : 'require', max: 1, onnotice: () => {}});
sql.unsafe(fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8')).then(() => { console.log('Database ready.'); return sql.end(); }).catch(e => { console.error(e.message); process.exit(1); });
