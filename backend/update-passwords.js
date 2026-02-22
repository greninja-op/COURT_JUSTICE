const pool = require('./src/config/database');

async function updatePasswords() {
  try {
    // New password hash for '#qwertyu'
    const newHash = '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm';
    
    const result = await pool.query(
      `UPDATE users 
       SET password_hash = $1 
       WHERE email IN ('admin', 'judge', 'lawyer', 'civil')
       RETURNING email, role, full_name`,
      [newHash]
    );
    
    console.log('✅ Passwords updated successfully!');
    console.log('Updated users:');
    result.rows.forEach(user => {
      console.log(`  - ${user.email} (${user.role}): ${user.full_name}`);
    });
    console.log('\nNew password for all test accounts: #qwertyu');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating passwords:', error.message);
    process.exit(1);
  }
}

updatePasswords();
