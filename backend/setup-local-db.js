const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Connect as postgres user (default superuser)
const adminPool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'postgres', // Try common default password
  port: 5432,
});

async function setupDatabase() {
  try {
    console.log('🔧 Setting up local PostgreSQL database...\n');
    
    // Create user if not exists
    console.log('1️⃣ Creating user civiceye_user...');
    await adminPool.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT FROM pg_user WHERE usename = 'civiceye_user') THEN
          CREATE USER civiceye_user WITH PASSWORD 'civiceye_pass';
        END IF;
      END
      $$;
    `);
    console.log('✅ User created/verified\n');
    
    // Create database if not exists
    console.log('2️⃣ Creating database civiceye...');
    try {
      await adminPool.query('CREATE DATABASE civiceye OWNER civiceye_user;');
      console.log('✅ Database created\n');
    } catch (err) {
      if (err.code === '42P04') {
        console.log('ℹ️  Database already exists\n');
      } else {
        throw err;
      }
    }
    
    await adminPool.end();
    
    // Connect to the new database
    const dbPool = new Pool({
      user: 'civiceye_user',
      host: 'localhost',
      database: 'civiceye',
      password: 'civiceye_pass',
      port: 5432,
    });
    
    // Run schema
    console.log('3️⃣ Creating tables...');
    const schema = fs.readFileSync(path.join(__dirname, 'src/database/schema.sql'), 'utf8');
    await dbPool.query(schema);
    console.log('✅ Tables created\n');
    
    // Verify
    const tables = await dbPool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    console.log('📊 Created tables:', tables.rows.map(r => r.table_name).join(', '));
    
    await dbPool.end();
    console.log('\n🎉 Database setup complete!');
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    console.error('Error code:', error.code);
    console.error('\nTroubleshooting:');
    console.error('- Make sure PostgreSQL is running');
    console.error('- Check if postgres user password is correct');
    console.error('- You may need to run: ALTER USER postgres PASSWORD \'postgres\';');
    process.exit(1);
  }
}

setupDatabase();
