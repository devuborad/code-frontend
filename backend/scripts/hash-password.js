// Quick script to hash a password and get the hash
// Usage: node scripts/hash-password.js yourpassword

const bcrypt = require('bcryptjs');

const password = process.argv[2] || 'admin123';

bcrypt.hash(password, 10)
  .then(hash => {
    console.log('\n✅ Password hashed successfully!');
    console.log('\n📋 Use this hash in your SQL query:');
    console.log(hash);
    console.log('\n💡 SQL INSERT example:');
    console.log(`INSERT INTO users (prn, mobile, email, password, role) VALUES ('admin', '1234567890', 'admin@codevimrash.com', '${hash}', 'admin');`);
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ Error hashing password:', error);
    process.exit(1);
  });

