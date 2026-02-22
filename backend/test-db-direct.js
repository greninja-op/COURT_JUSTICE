const { Pool } = require('pg');

const pool = new Pool({
  user: 'civiceye_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
});

async function test() {
  try {
    console.log('Testing connection...');
    const result = await pool.query('SELECT email FROM users WHERE email = $1', ['qwerty@gmail.com']);
    console.log('✅ Success!');
    console.log('User found:', result.rows[0]);
    await pool.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Code:', error.code);
    process.exit(1);
  }
}

test();
