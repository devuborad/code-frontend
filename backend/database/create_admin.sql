-- Create Admin User Script
-- This script adds a role column to users table and creates an admin user
-- Username: admin
-- Password: admin123

USE codevimrash_db;

-- Add role column to users table if it doesn't exist
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS role ENUM('user', 'admin') DEFAULT 'user' AFTER password;

-- Create admin user
-- Note: The password 'admin123' will be hashed using bcrypt
-- You need to hash it first, or use the Node.js script provided

-- Option 1: Using a pre-hashed password (run the create-admin.js script first)
-- INSERT INTO users (prn, mobile, email, password, role) 
-- VALUES ('admin', '1234567890', 'admin@codevimrash.com', '$2a$10$hashed_password_here', 'admin')
-- ON DUPLICATE KEY UPDATE role = 'admin';

-- Option 2: Use the Node.js script (create-admin.js) which will hash the password properly

