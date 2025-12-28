-- SIMPLE ONE-QUERY SOLUTION FOR ADMIN USER
-- Copy and paste this entire block into MySQL and run it

USE codevimrash_db;

-- First, add the role column (ignore error if it already exists)
SET @sql = IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
   WHERE table_schema = DATABASE() 
   AND table_name = 'users' 
   AND column_name = 'role') = 0,
  'ALTER TABLE users ADD COLUMN role ENUM(\'user\', \'admin\') DEFAULT \'user\' AFTER password',
  'SELECT "Role column already exists" AS message'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Now insert/update admin user
-- Username: admin, Password: admin123
INSERT INTO users (prn, mobile, email, password, role) 
VALUES ('admin', '1234567890', 'admin@codevimrash.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin')
ON DUPLICATE KEY UPDATE 
  password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  role = 'admin',
  mobile = '1234567890';

SELECT '✅ Admin user created/updated successfully!' AS result;
SELECT 'Login with: PRN=admin or Email=admin@codevimrash.com, Password=admin123' AS credentials;

