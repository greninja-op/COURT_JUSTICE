const { Client } = require('pg');
const c = new Client({
  user: 'civiceye_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432
});
c.connect()
  .then(() => { console.log('✅ localhost works'); return c.end(); })
  .catch(e => { console.error('❌ localhost failed:', e.message); process.exit(1); });
