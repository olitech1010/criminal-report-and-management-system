-- Seed data for ICRCRMS Ghana
-- Insert sample data for testing and demonstration

-- Insert sample users (officers)
INSERT INTO users (email, password_hash, name, role, badge_number, department, phone) VALUES
('admin@police.gov.gh', '$2b$10$example_hash_1', 'System Administrator', 'admin', 'ADM001', 'IT Department', '+233200000001'),
('officer1@police.gov.gh', '$2b$10$example_hash_2', 'Kwame Asante', 'officer', 'OFF001', 'Accra Central', '+233200000002'),
('officer2@police.gov.gh', '$2b$10$example_hash_3', 'Ama Serwaa', 'officer', 'OFF002', 'Kumasi Division', '+233200000003'),
('investigator1@police.gov.gh', '$2b$10$example_hash_4', 'John Mensah', 'investigator', 'INV001', 'CID Headquarters', '+233200000004'),
('analyst1@police.gov.gh', '$2b$10$example_hash_5', 'Grace Osei', 'analyst', 'ANA001', 'Crime Analysis Unit', '+233200000005');

-- Insert sample criminal records
INSERT INTO criminal_records (record_id, first_name, last_name, date_of_birth, gender, nationality, id_number, address, phone, occupation, created_by) VALUES
('CR001', 'Kofi', 'Mensah', '1985-03-15', 'Male', 'Ghanaian', 'GHA-123456789-1', 'Accra New Town, Greater Accra', '+233244123456', 'Trader', 2),
('CR002', 'Akosua', 'Boateng', '1990-07-22', 'Female', 'Ghanaian', 'GHA-987654321-2', 'Kumasi, Ashanti Region', '+233244987654', 'Unemployed', 3),
('CR003', 'Ibrahim', 'Mohammed', '1988-11-08', 'Male', 'Ghanaian', 'GHA-456789123-3', 'Tamale, Northern Region', '+233244456789', 'Mechanic', 2),
('CR004', 'Efua', 'Asante', '1992-05-30', 'Female', 'Ghanaian', 'GHA-789123456-4', 'Tema, Greater Accra', '+233244789123', 'Student', 2),
('CR005', 'Kwaku', 'Owusu', '1987-09-12', 'Male', 'Ghanaian', 'GHA-321654987-5', 'Takoradi, Western Region', '+233244321654', 'Fisherman', 3);

-- Insert sample offenses
INSERT INTO offenses (criminal_record_id, offense_type, offense_description, offense_date, location, latitude, longitude, severity, status, investigating_officer) VALUES
(1, 'Theft', 'Stealing from a shop in Accra Central Market', '2024-01-15', 'Accra Central Market', 5.6037, -0.1870, 'Medium', 'Convicted', 4),
(2, 'Fraud', 'Mobile money fraud involving multiple victims', '2024-01-10', 'Kumasi Central', 6.6885, -1.6244, 'High', 'Under Investigation', 4),
(3, 'Assault', 'Physical assault during a dispute', '2024-01-08', 'Tamale Market', 9.4034, -0.8424, 'Low', 'Acquitted', 4),
(4, 'Burglary', 'Breaking into residential property', '2024-01-12', 'Tema Community 1', 5.5502, -0.2174, 'Medium', 'Charged', 4),
(5, 'Drug Offense', 'Possession of illegal substances', '2024-01-05', 'Takoradi Harbor', 4.8845, -2.3200, 'High', 'Convicted', 4);

-- Insert sample crime reports
INSERT INTO crime_reports (report_id, incident_type, incident_description, incident_date, location, latitude, longitude, reporter_name, reporter_phone, priority, status, assigned_officer, created_by) VALUES
('RPT001', 'Robbery', 'Armed robbery at a local bank', '2024-01-20 14:30:00', 'Accra Central Bank', 5.6037, -0.1870, 'Anonymous Caller', '+233200000000', 'Emergency', 'Under Investigation', 2, 2),
('RPT002', 'Domestic Violence', 'Domestic violence incident reported by neighbor', '2024-01-19 20:15:00', 'East Legon Residential Area', 5.6500, -0.1500, 'Concerned Neighbor', '+233244000001', 'High', 'Under Investigation', 3, 2),
('RPT003', 'Vehicle Theft', 'Car stolen from parking lot', '2024-01-18 09:00:00', 'Accra Mall Parking', 5.6200, -0.1800, 'John Doe', '+233244000002', 'Medium', 'Reported', 2, 2),
('RPT004', 'Cybercrime', 'Online banking fraud reported', '2024-01-17 16:45:00', 'Kumasi Tech Hub', 6.6885, -1.6244, 'Tech Company CEO', '+233244000003', 'High', 'Under Investigation', 4, 3),
('RPT005', 'Vandalism', 'Public property damage', '2024-01-16 22:30:00', 'Tamale Central Park', 9.4034, -0.8424, 'Park Security', '+233244000004', 'Low', 'Reported', 2, 2);

-- Insert sample evidence
INSERT INTO evidence (crime_report_id, evidence_type, description, collected_by) VALUES
(1, 'Video', 'CCTV footage from bank security cameras', 4),
(1, 'Photo', 'Photos of the crime scene', 4),
(2, 'Photo', 'Photos of injuries sustained by victim', 3),
(3, 'Document', 'Vehicle registration and insurance documents', 2),
(4, 'Digital', 'Digital forensics evidence from compromised accounts', 4),
(5, 'Photo', 'Photos of vandalized public property', 2);

-- Insert sample investigation notes
INSERT INTO investigation_notes (crime_report_id, note_text, note_type, created_by) VALUES
(1, 'Initial response team arrived at scene within 10 minutes. Bank manager cooperating fully with investigation.', 'General', 2),
(1, 'CCTV footage shows 3 suspects, all male, approximately 25-35 years old. Vehicle license plate partially visible.', 'Evidence', 4),
(2, 'Victim interviewed at hospital. Suspect is known to victim. Restraining order requested.', 'Interview', 3),
(3, 'Vehicle reported stolen matches description of car seen speeding away from mall. Checking traffic cameras.', 'Follow-up', 2),
(4, 'Digital forensics team analyzing compromised systems. Multiple accounts affected across different banks.', 'Evidence', 4);

-- Insert sample audit log entries
INSERT INTO audit_log (user_id, action, table_name, record_id, ip_address) VALUES
(2, 'CREATE', 'crime_reports', 1, '192.168.1.100'),
(3, 'UPDATE', 'crime_reports', 2, '192.168.1.101'),
(4, 'CREATE', 'evidence', 1, '192.168.1.102'),
(2, 'CREATE', 'investigation_notes', 1, '192.168.1.100'),
(4, 'UPDATE', 'offenses', 1, '192.168.1.102');
