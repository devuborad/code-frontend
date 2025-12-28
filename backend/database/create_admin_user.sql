-- Single SQL Query to Create Admin User
-- Run this entire file in MySQL

USE codevimrash_db;

-- Step 1: Add role column (run this first if column doesn't exist)
-- If you get error "Duplicate column name", skip this step
ALTER TABLE users ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER password;

-- Step 2: Insert admin user (this is the main query)
-- Password 'admin123' is pre-hashed: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
INSERT INTO users (prn, mobile, email, password, role) 
VALUES ('admin', '1234567890', 'admin@codevimrash.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin')
ON DUPLICATE KEY UPDATE 
  password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  role = 'admin';

-- Verify the admin was created
SELECT 'Admin user created successfully!' AS status;
SELECT prn, email, role FROM users WHERE prn = 'admin';

