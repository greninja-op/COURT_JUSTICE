const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

async function completeSetup() {
  console.log('🚀 Starting Complete Setup...\n');
  
  // Step 1: Connect to database
  console.log('1️⃣ Connecting to PostgreSQL...');
  const pool = new Pool({
    user: 'civiceye_user',
    host: 'localhost',
    database: 'civiceye',
    password: 'civiceye_pass',
    port: 5433,
  });
  
  try {
    await pool.query('SELECT 1');
    console.log('✅ Connected to database\n');
  } catch (err) {
    console.error('❌ Cannot connect to database:', err.message);
    console.error('\nMake sure Docker is running: docker-compose up -d');
    process.exit(1);
  }
  
  // Step 2: Check if tables exist
  console.log('2️⃣ Checking database schema...');
  const tables = await pool.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public'
    ORDER BY table_name
  `);
  
  if (tables.rows.length === 0) {
    console.log('📋 No tables found. Creating schema...');
    const schema = fs.readFileSync(path.join(__dirname, 'src/database/schema.sql'), 'utf8');
    await pool.query(schema);
    console.log('✅ Schema created\n');
  } else {
    console.log('✅ Tables exist:', tables.rows.map(r => r.table_name).join(', '));
    console.log('');
  }
  
  // Step 3: Create 4 test users (one for each role)
  console.log('3️⃣ Creating test user accounts...');
  const password = '#qwertyu';
  const hashedPassword = await bcrypt.hash(password, 10);
  
  const testUsers = [
    { email: 'civil', role: 'CIVILIAN', full_name: 'Civil User', is_verified: true },
    { email: 'lawyer', role: 'LAWYER', full_name: 'Lawyer User', is_verified: true, bar_council_id: 'BAR123' },
    { email: 'judge', role: 'JUDGE', full_name: 'Judge User', is_verified: true },
    { email: 'admin', role: 'ADMIN', full_name: 'Admin User', is_verified: true }
  ];
  
  for (const user of testUsers) {
    try {
      // Check if user exists
      const existing = await pool.query('SELECT id FROM users WHERE email = $1', [user.email]);
      
      if (existing.rows.length > 0) {
        console.log(`ℹ️  User '${user.email}' already exists. Updating password...`);
        await pool.query(
          'UPDATE users SET password_hash = $1 WHERE email = $2',
          [hashedPassword, user.email]
        );
      } else {
        // Insert new user
        const result = await pool.query(
          `INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING id`,
          [user.email, hashedPassword, user.role, user.full_name, '1234567890', user.is_verified]
        );
        
        const userId = result.rows[0].id;
        
        // Create lawyer stats if role is LAWYER
        if (user.role === 'LAWYER') {
          await pool.query(
            `INSERT INTO lawyer_stats (user_id, bar_council_id, total_cases, wins, losses)
             VALUES ($1, $2, 0, 0, 0)`,
            [userId, user.bar_council_id]
          );
        }
        
        console.log(`✅ User '${user.email}' created (${user.role})`);
      }
    } catch (err) {
      console.error(`❌ Error creating user '${user.email}':`, err.message);
    }
  }
  
  console.log('');
  
  // Step 4: Verify users
  console.log('4️⃣ Verifying user accounts...');
  const users = await pool.query(
    `SELECT u.id, u.email, u.role, u.full_name, ls.bar_council_id
     FROM users u
     LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
     ORDER BY u.role`
  );
  
  console.log('✅ All users verified:');
  users.rows.forEach(user => {
    console.log(`   - ${user.email.padEnd(10)} | ${user.role.padEnd(10)} | ${user.full_name}`);
  });
  console.log('');
  
  await pool.end();
  
  console.log('🎉 Setup Complete!');
  console.log('\n📝 Test Credentials (All passwords: #qwertyu):');
  console.log('   Username: civil   | Role: CIVILIAN');
  console.log('   Username: lawyer  | Role: LAWYER');
  console.log('   Username: judge   | Role: JUDGE');
  console.log('   Username: admin   | Role: ADMIN');
  console.log('\n🚀 Next Steps:');
  console.log('   1. Backend should already be running on port 3000');
  console.log('   2. Frontend should already be running on port 5174');
  console.log('   3. Open http://localhost:5174 and login!');
}

completeSetup().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
