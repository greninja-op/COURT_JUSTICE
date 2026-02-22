const { Pool } = require('pg');

const passwords = ['', 'postgres', 'admin', 'password', '123456', 'root'];

async function tryPassword(password) {
  const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: password,
    port: 5432,
  });
  
  try {
    await pool.query('SELECT 1');
    await pool.end();
    return true;
  } catch (err) {
    await pool.end();
    return false;
  }
}

async function findPassword() {
  console.log('🔍 Trying to find postgres password...\n');
  
  for (const pwd of passwords) {
    const display = pwd === '' ? '(empty)' : pwd;
    process.stdout.write(`Trying password: ${display}... `);
    
    if (await tryPassword(pwd)) {
      console.log('✅ SUCCESS!');
      console.log(`\n🎉 Found working password: "${pwd}"`);
      console.log('\nUpdate setup-local-db.js with this password.');
      return;
    } else {
      console.log('❌');
    }
  }
  
  console.log('\n❌ None of the common passwords worked.');
  console.log('\nOptions:');
  console.log('1. Start Docker Desktop and use: docker-compose up -d');
  console.log('2. Find your PostgreSQL password in the installation directory');
  console.log('3. Reset postgres password using pg_hba.conf trust method');
}

findPassword();
