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
    const client = await pool.connect();
    console.log('✅ Successfully connected to PostgreSQL!');
    
    const result = await client.query('SELECT NOW(), current_user, current_database()');
    console.log('📊 Query result:', result.rows[0]);
    
    const tables = await client.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public'");
    console.log('📋 Tables:', tables.rows.map(r => r.tablename));
    
    client.release();
    process.exit(0);
  } catch (err) {
    console.error('❌ Connection error:', err.message);
    console.error('Full error:', err);
    process.exit(1);
  }
}

testConnection();
