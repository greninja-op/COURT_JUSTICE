const { Pool } = require('pg');

const pool = new Pool({
  user: 'civiceye_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Connection error:', err.message);
    console.error('Error code:', err.code);
  } else {
    console.log('✅ Connection successful!');
    console.log('Server time:', res.rows[0].now);
  }
  pool.end();
});
