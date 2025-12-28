-- Admin Panel Tables for CodeVimrash
-- Run this SQL file to create tables for Events, Gallery, Announcements, and Team

USE codevimrash_db;

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  location VARCHAR(200) NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_created_at (created_at)
);

-- Gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  image_url VARCHAR(500) NOT NULL,
  category ENUM('event', 'workshop', 'hackathon', 'meetup', 'other') DEFAULT 'event',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_created_at (created_at)
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  priority ENUM('normal', 'medium', 'high') DEFAULT 'normal',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_priority (priority),
  INDEX idx_is_active (is_active),
  INDEX idx_created_at (created_at)
);

-- Team table
CREATE TABLE IF NOT EXISTS team (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role ENUM('admin', 'member', 'mentor') NOT NULL,
  position VARCHAR(100) NOT NULL,
  bio TEXT,
  image_url VARCHAR(500),
  email VARCHAR(100),
  linkedin VARCHAR(200),
  github VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_role (role),
  INDEX idx_created_at (created_at)
);

-- Sample data (optional - you can remove this section if you don't want sample data)
-- Insert sample event
INSERT INTO events (title, description, date, time, location, image_url) VALUES
('Hackathon 2024', 'Annual coding hackathon for all students', '2024-12-15', '10:00:00', 'Main Hall', 'https://via.placeholder.com/400x300');

-- Insert sample gallery item
INSERT INTO gallery (title, description, image_url, category) VALUES
('Hackathon 2024', 'Photos from our annual hackathon', 'https://via.placeholder.com/400x300', 'hackathon');

-- Insert sample announcement
INSERT INTO announcements (title, content, priority, is_active) VALUES
('Welcome to CodeVimrash!', 'We are excited to announce the launch of our coding club. Join us for amazing events and workshops!', 'high', TRUE);

-- Insert sample team member
INSERT INTO team (name, role, position, bio, image_url, email) VALUES
('John Doe', 'admin', 'President', 'Passionate about coding and community building', 'https://via.placeholder.com/200x200', 'john@example.com');

