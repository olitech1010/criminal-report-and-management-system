-- ICRCRMS Database Schema
-- Integrated Criminal Records and Crime Reporting Management System

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS icrcrms_ghana;
USE icrcrms_ghana;

-- Users table for authentication
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role ENUM('admin', 'officer', 'investigator', 'analyst') DEFAULT 'officer',
    badge_number VARCHAR(50) UNIQUE,
    department VARCHAR(100),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Criminal records table
CREATE TABLE criminal_records (
    id SERIAL PRIMARY KEY,
    record_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    date_of_birth DATE,
    gender ENUM('Male', 'Female', 'Other'),
    nationality VARCHAR(50) DEFAULT 'Ghanaian',
    id_number VARCHAR(50), -- Ghana Card or other ID
    address TEXT,
    phone VARCHAR(20),
    occupation VARCHAR(100),
    fingerprint_data LONGTEXT, -- JSON or base64 encoded
    photo_url VARCHAR(500),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Offenses table
CREATE TABLE offenses (
    id SERIAL PRIMARY KEY,
    criminal_record_id INT NOT NULL,
    offense_type VARCHAR(100) NOT NULL,
    offense_description TEXT,
    offense_date DATE NOT NULL,
    location VARCHAR(200),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    severity ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Medium',
    status ENUM('Under Investigation', 'Charged', 'Convicted', 'Acquitted', 'Dismissed') DEFAULT 'Under Investigation',
    court_case_number VARCHAR(50),
    sentence TEXT,
    fine_amount DECIMAL(10, 2),
    investigating_officer INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (criminal_record_id) REFERENCES criminal_records(id) ON DELETE CASCADE,
    FOREIGN KEY (investigating_officer) REFERENCES users(id)
);

-- Crime reports table (for new incidents)
CREATE TABLE crime_reports (
    id SERIAL PRIMARY KEY,
    report_id VARCHAR(20) UNIQUE NOT NULL,
    incident_type VARCHAR(100) NOT NULL,
    incident_description TEXT NOT NULL,
    incident_date DATETIME NOT NULL,
    location VARCHAR(200) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    reporter_name VARCHAR(200),
    reporter_phone VARCHAR(20),
    reporter_email VARCHAR(255),
    reporter_address TEXT,
    witness_info TEXT,
    evidence_description TEXT,
    priority ENUM('Low', 'Medium', 'High', 'Emergency') DEFAULT 'Medium',
    status ENUM('Reported', 'Under Investigation', 'Resolved', 'Closed') DEFAULT 'Reported',
    assigned_officer INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_officer) REFERENCES users(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Evidence table
CREATE TABLE evidence (
    id SERIAL PRIMARY KEY,
    crime_report_id INT,
    offense_id INT,
    evidence_type ENUM('Photo', 'Video', 'Document', 'Physical', 'Digital', 'Other') NOT NULL,
    description TEXT,
    file_url VARCHAR(500),
    file_hash VARCHAR(255), -- For integrity verification
    collected_by INT,
    collected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    chain_of_custody TEXT, -- JSON format for tracking
    FOREIGN KEY (crime_report_id) REFERENCES crime_reports(id) ON DELETE CASCADE,
    FOREIGN KEY (offense_id) REFERENCES offenses(id) ON DELETE CASCADE,
    FOREIGN KEY (collected_by) REFERENCES users(id)
);

-- Investigation notes table
CREATE TABLE investigation_notes (
    id SERIAL PRIMARY KEY,
    crime_report_id INT,
    offense_id INT,
    note_text TEXT NOT NULL,
    note_type ENUM('General', 'Interview', 'Evidence', 'Follow-up', 'Court') DEFAULT 'General',
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (crime_report_id) REFERENCES crime_reports(id) ON DELETE CASCADE,
    FOREIGN KEY (offense_id) REFERENCES offenses(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- System audit log
CREATE TABLE audit_log (
    id SERIAL PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(50),
    record_id INT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create indexes for better performance
CREATE INDEX idx_criminal_records_name ON criminal_records(last_name, first_name);
CREATE INDEX idx_criminal_records_id_number ON criminal_records(id_number);
CREATE INDEX idx_offenses_date ON offenses(offense_date);
CREATE INDEX idx_offenses_location ON offenses(latitude, longitude);
CREATE INDEX idx_crime_reports_date ON crime_reports(incident_date);
CREATE INDEX idx_crime_reports_location ON crime_reports(latitude, longitude);
CREATE INDEX idx_crime_reports_status ON crime_reports(status);
CREATE INDEX idx_audit_log_user_date ON audit_log(user_id, created_at);
