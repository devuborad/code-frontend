// Script to fix admin password if it's incorrect
const bcrypt = require('bcryptjs');
const pool = require('../config/database');
require('dotenv').config();

async function fixAdminPassword() {
  try {
    console.log('🔧 Fixing admin password...\n');

    // Get admin user
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE prn = ? OR email = ?',
      ['admin', 'admin@codevimrash.com']
    );

    if (users.length === 0) {
      console.log('❌ Admin user not found!');
      console.log('Please create admin user first using the SQL query.');
      process.exit(1);
    }

    const admin = users[0];
    console.log('✅ Admin user found');
    console.log('   PRN:', admin.prn);
    console.log('   Email:', admin.email);
    console.log('   Current password hash:', admin.password.substring(0, 30) + '...\n');

    // Hash the correct password
    const correctPassword = 'admin123';
    const hashedPassword = await bcrypt.hash(correctPassword, 10);
    
    console.log('🔐 Hashing new password...');
    console.log('   New password hash:', hashedPassword.substring(0, 30) + '...\n');

    // Update admin password
    await pool.execute(
      'UPDATE users SET password = ?, role = ? WHERE prn = ? OR email = ?',
      [hashedPassword, 'admin', 'admin', 'admin@codevimrash.com']
    );

    console.log('✅ Admin password updated successfully!');
    console.log('\n📋 Admin Credentials:');
    console.log('   PRN: admin');
    console.log('   Email: admin@codevimrash.com');
    console.log('   Password: admin123');
    console.log('   Role: admin');
    console.log('\n💡 You can now login with these credentials!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing admin password:', error);
    process.exit(1);
  }
}

fixAdminPassword();

