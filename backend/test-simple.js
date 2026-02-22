const { Client } = require('pg');

const client = new Client({
  user: 'civiceye_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
});

console.log('Attempting to connect with:');
console.log('  user:', client.user);
console.log('  host:', client.host);
console.log('  database:', client.database);
console.log('  port:', client.port);
console.log('  password:', client.password ? '***' : 'NOT SET');

client.connect()
  .then(() => {
    console.log('✅ Connected successfully!');
    return client.query('SELECT NOW(), current_user, current_database()');
  })
  .then(result => {
    console.log('📊 Query result:', result.rows[0]);
    return client.end();
  })
  .then(() => {
    console.log('✅ Connection closed');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err.message);
    console.error('Error code:', err.code);
    console.error('Error detail:', err.detail);
    process.exit(1);
  });
