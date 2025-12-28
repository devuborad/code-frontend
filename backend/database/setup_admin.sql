-- Setup Admin User for CodeVimrash
-- Run this SQL file to add role column and create admin user
-- IMPORTANT: You need to hash the password first using the Node.js script
-- OR use the pre-hashed password provided below

USE codevimrash_db;

-- Step 1: Add role column to users table (if it doesn't exist)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS role ENUM('user', 'admin') DEFAULT 'user' AFTER password;

-- Step 2: Create admin user
-- Note: The password 'admin123' is hashed using bcrypt
-- Pre-hashed password for 'admin123': $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy

-- Delete existing admin if exists (to avoid conflicts)
DELETE FROM users WHERE prn = 'admin' OR email = 'admin@codevimrash.com';

-- Insert admin user with hashed password
INSERT INTO users (prn, mobile, email, password, role) 
VALUES (
  'admin',
  '1234567890',
  'admin@codevimrash.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  'admin'
);

-- Verify admin user was created
SELECT id, prn, email, role, created_at FROM users WHERE role = 'admin';

-- Success message
SELECT 'Admin user created successfully!' AS message;
SELECT 'Login with PRN: admin or Email: admin@codevimrash.com, Password: admin123' AS credentials;

