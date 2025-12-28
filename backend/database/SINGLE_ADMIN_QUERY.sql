-- SINGLE QUERY TO CREATE ADMIN USER
-- Copy and run this in MySQL

USE codevimrash_db;

-- If role column doesn't exist, run this first (only once):
ALTER TABLE users ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER password;

-- MAIN QUERY - Run this to create/update admin user:
INSERT INTO users (prn, mobile, email, password, role) 
VALUES ('admin', '1234567890', 'admin@codevimrash.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin')
ON DUPLICATE KEY UPDATE 
  password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  role = 'admin';

-- Admin Credentials:
-- Username/PRN: admin
-- Email: admin@codevimrash.com  
-- Password: admin123

