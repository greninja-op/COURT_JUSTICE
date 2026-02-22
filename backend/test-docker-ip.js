const { Client } = require('pg');
const c = new Client({
  user: 'civiceye_user',
  host: '172.19.0.4',  // Docker container IP
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432
});

console.log('Connecting to Docker IP 172.19.0.4...');
c.connect()
  .then(() => { 
    console.log('✅ Connected via Docker IP!'); 
    return c.query('SELECT NOW(), current_user');
  })
  .then(r => {
    console.log('Result:', r.rows[0]);
    return c.end();
  })
  .catch(e => { 
    console.error('❌ Failed:', e.message);
  });
