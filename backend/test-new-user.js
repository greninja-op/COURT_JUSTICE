const { Client } = require('pg');
const c = new Client({
  user: 'test_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'test123',
  port: 5432
});
c.connect()
  .then(() => { console.log('✅ test_user works!'); return c.query('SELECT current_user'); })
  .then(r => { console.log('User:', r.rows[0]); return c.end(); })
  .catch(e => { console.error('❌ Failed:', e.message); });
