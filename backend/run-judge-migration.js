const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'civiceye_user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'civiceye',
  password: process.env.DB_PASSWORD || 'civiceye_pass',
  port: process.env.DB_PORT || 5433,
});

async function runMigration() {
  try {
    console.log('🔧 Running Judge Dashboard migration...');
    
    const sqlPath = path.join(__dirname, 'migrate-judge-dashboard.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    await pool.query(sql);
    
    console.log('✅ Migration completed successfully!');
    console.log('\nChanges applied:');
    console.log('- Added is_urgent column to cases table');
    console.log('- Added VERDICT_PENDING status to cases');
    console.log('- Updated sample data for testing');
    console.log('\nYou can now test the Judge Dashboard with:');
    console.log('- Login as judge@court.gov (password: #qwertyu)');
    console.log('- View Today\'s Cause List and Pending Verdicts');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
  } finally {
    await pool.end();
  }
}

runMigration();
