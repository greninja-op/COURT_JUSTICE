const { Client } = require('pg');

const client = new Client({
  user: 'civiceye_user',
  host: '127.0.0.1',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
});

console.log('Connecting to 127.0.0.1:5432...');

client.connect()
  .then(() => {
    console.log('✅ Connected!');
    return client.query('SELECT NOW()');
  })
  .then(result => {
    console.log('Result:', result.rows[0]);
    return client.end();
  })
  .catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
  });
