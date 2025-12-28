const bcrypt = require('bcryptjs');
const pool = require('../config/database');
require('dotenv').config();

async function createAdmin() {
  try {
    // Check if role column exists, if not add it
    try {
      await pool.execute('ALTER TABLE users ADD COLUMN role ENUM("user", "admin") DEFAULT "user" AFTER password');
      console.log('✓ Role column added to users table');
    } catch (error) {
      if (error.code === 'ER_DUP_FIELDNAME') {
        console.log('✓ Role column already exists');
      } else {
        throw error;
      }
    }

    // Admin credentials
    const adminData = {
      prn: 'admin',
      mobile: '1234567890',
      email: 'admin@codevimrash.com',
      password: 'admin123',
      role: 'admin'
    };

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 10);
    console.log('✓ Password hashed');

    // Check if admin already exists
    const [existingAdmins] = await pool.execute(
      'SELECT * FROM users WHERE prn = ? OR email = ?',
      [adminData.prn, adminData.email]
    );

    if (existingAdmins.length > 0) {
      // Update existing admin
      await pool.execute(
        'UPDATE users SET password = ?, role = ? WHERE prn = ? OR email = ?',
        [hashedPassword, adminData.role, adminData.prn, adminData.email]
      );
      console.log('✓ Admin user updated');
      console.log('\n📋 Admin Credentials:');
      console.log('   Username/PRN: admin');
      console.log('   Email: admin@codevimrash.com');
      console.log('   Password: admin123');
      console.log('   Role: admin');
    } else {
      // Create new admin
      await pool.execute(
        'INSERT INTO users (prn, mobile, email, password, role) VALUES (?, ?, ?, ?, ?)',
        [adminData.prn, adminData.mobile, adminData.email, hashedPassword, adminData.role]
      );
      console.log('✓ Admin user created');
      console.log('\n📋 Admin Credentials:');
      console.log('   Username/PRN: admin');
      console.log('   Email: admin@codevimrash.com');
      console.log('   Password: admin123');
      console.log('   Role: admin');
    }

    console.log('\n✅ Admin setup complete!');
    console.log('\n💡 You can now login using:');
    console.log('   - PRN: admin');
    console.log('   - Email: admin@codevimrash.com');
    console.log('   - Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();

