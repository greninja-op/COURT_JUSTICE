const { Client } = require('pg');
const c = new Client({
  user: 'civiceye_user',
  host: '127.0.0.1',  // Force IPv4
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
  // Force IPv4
  options: '-c client_encoding=UTF8'
});

console.log('Connecting to IPv4 127.0.0.1...');
c.connect()
  .then(() => { 
    console.log('✅ Connected!'); 
    return c.query('SELECT inet_server_addr(), inet_server_port()');
  })
  .then(r => {
    console.log('Server address:', r.rows[0]);
    return c.end();
  })
  .catch(e => { 
    console.error('❌ Failed:', e.message);
    console.error('Code:', e.code);
  });
