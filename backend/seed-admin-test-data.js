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

async function seedAdminTestData() {
  try {
    console.log('📋 Seeding Admin Dashboard test data...');
    
    const sqlPath = path.join(__dirname, 'seed-pending-lawyers.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    await pool.query(sql);
    
    console.log('✅ Admin test data seeded successfully!');
    console.log('\nTest the Admin Dashboard:');
    console.log('1. Login as admin@court.gov (password: #qwertyu)');
    console.log('2. View the Platform Control Panel');
    console.log('3. You should see:');
    console.log('   - 3 pending lawyer verifications');
    console.log('   - System health monitor (Server, AI Service, Database)');
    console.log('   - User statistics (Civilians, Lawyers, Cases)');
    console.log('4. Test Approve/Reject buttons on pending lawyers');
    
  } catch (error) {
    console.error('❌ Error seeding admin test data:', error.message);
  } finally {
    await pool.end();
  }
}

seedAdminTestData();
