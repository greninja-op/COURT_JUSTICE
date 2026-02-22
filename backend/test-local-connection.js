const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: 'civiceye_user',
  host: 'localhost',
  database: 'civiceye',
  password: 'civiceye_pass',
  port: 5432,
});

async function testConnection() {
  try {
    console.log('🔍 Testing connection to PostgreSQL...');
    console.log('Config:', {
      user: 'civiceye_user',
      host: 'localhost',
      database: 'civiceye',
      port: 5432
    });
    
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Connection successful!');
    console.log('Server time:', result.rows[0].now);
    
    // Check if tables exist
    const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log('\n📊 Existing tables:', tables.rows.map(r => r.table_name));
    
    // Check if user exists
    const users = await pool.query('SELECT email, role FROM users');
    console.log('\n👥 Existing users:', users.rows);
    
    await pool.end();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.error('Error code:', error.code);
    process.exit(1);
  }
}

testConnection();
