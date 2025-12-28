// Test script to verify admin user and password hash
const bcrypt = require('bcryptjs');
const pool = require('../config/database');
require('dotenv').config();

async function testAdminLogin() {
  try {
    console.log('🔍 Testing admin user...\n');

    // Get admin user
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE prn = ? OR email = ?',
      ['admin', 'admin@codevimrash.com']
    );

    if (users.length === 0) {
      console.log('❌ Admin user not found!');
      console.log('Run the SQL query to create admin user first.');
      process.exit(1);
    }

    const admin = users[0];
    console.log('✅ Admin user found:');
    console.log('   PRN:', admin.prn);
    console.log('   Email:', admin.email);
    console.log('   Role:', admin.role || 'not set');
    console.log('   Password hash:', admin.password.substring(0, 30) + '...\n');

    // Test password
    const testPassword = 'admin123';
    const isValid = await bcrypt.compare(testPassword, admin.password);

    if (isValid) {
      console.log('✅ Password "admin123" is CORRECT!');
      console.log('\n💡 You can login with:');
      console.log('   PRN: admin');
      console.log('   Email: admin@codevimrash.com');
      console.log('   Password: admin123');
    } else {
      console.log('❌ Password "admin123" is INCORRECT!');
      console.log('\n🔧 Fix: Run this to update the password:');
      const newHash = await bcrypt.hash(testPassword, 10);
      console.log('\nUPDATE users SET password = ? WHERE prn = ?;');
      console.log('Hash:', newHash);
      console.log('PRN: admin');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testAdminLogin();

