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

async function seedCalendarData() {
  try {
    console.log('🗓️  Seeding calendar data for Judge Calendar testing...');
    
    const sqlPath = path.join(__dirname, 'seed-hearings.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    await pool.query(sql);
    
    console.log('✅ Calendar data seeded successfully!');
    console.log('\nTest the Judge Calendar:');
    console.log('1. Login as judge@court.gov (password: #qwertyu)');
    console.log('2. Navigate to Calendar in the Judge Portal');
    console.log('3. You should see:');
    console.log('   - Feb 3: Green (5 hearings - Low traffic)');
    console.log('   - Feb 5: Orange (15 hearings - Moderate load)');
    console.log('   - Feb 10: Red (25 hearings - Overloaded!)');
    console.log('   - Other dates with scattered hearings');
    
  } catch (error) {
    console.error('❌ Error seeding calendar data:', error.message);
  } finally {
    await pool.end();
  }
}

seedCalendarData();
