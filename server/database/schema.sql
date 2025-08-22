-- Create database
CREATE DATABASE IF NOT EXISTS timezone_planner;
USE timezone_planner;

-- Create meetings table
CREATE TABLE IF NOT EXISTS meetings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    timezone VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create timezones reference table (optional)
CREATE TABLE IF NOT EXISTS timezones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    offset VARCHAR(10) NOT NULL,
    description VARCHAR(255)
);

-- Insert some common timezones
INSERT IGNORE INTO timezones (name, offset, description) VALUES
('UTC', '+00:00', 'Coordinated Universal Time'),
('America/New_York', '-05:00', 'Eastern Time'),
('America/Chicago', '-06:00', 'Central Time'),
('America/Denver', '-07:00', 'Mountain Time'),
('America/Los_Angeles', '-08:00', 'Pacific Time'),
('Europe/London', '+00:00', 'Greenwich Mean Time'),
('Europe/Paris', '+01:00', 'Central European Time'),
('Asia/Tokyo', '+09:00', 'Japan Standard Time'),
('Asia/Shanghai', '+08:00', 'China Standard Time'),
('Australia/Sydney', '+10:00', 'Australian Eastern Time');
