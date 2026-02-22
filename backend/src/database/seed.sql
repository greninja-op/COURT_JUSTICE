-- Seed data for Court Justice system
-- Run this after schema.sql to create test users

-- Create test users (password for all is '#qwertyu')
-- Password hash for '#qwertyu': $2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm

-- Admin user
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('admin@court.gov', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'ADMIN', 'System Administrator', '9876543210', TRUE);

-- Judge user
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('judge@court.gov', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'JUDGE', 'Justice Ramesh Kumar', '9876543211', TRUE);

-- Lawyer user
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('lawyer@example.com', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'LAWYER', 'Adv. Priya Sharma', '9876543212', TRUE);

-- Civilian user
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('civilian@example.com', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'CIVILIAN', 'Rajesh Patel', '9876543213', TRUE);

-- Create lawyer stats for the lawyer user
INSERT INTO lawyer_stats (user_id, bar_council_id, total_cases, wins, losses, win_rate)
VALUES (3, 'BAR/KL/2020/12345', 50, 35, 15, 70.00);

-- Create a sample case
INSERT INTO cases (cnr_number, petitioner_id, petitioner_name, respondent_name, lawyer_id, judge_id, status, filing_date)
VALUES ('KL-HC-2026-001', 4, 'Rajesh Patel', 'ABC Corporation Ltd', 3, 2, 'FILED', CURRENT_DATE);

-- Create a hearing for the sample case
INSERT INTO hearings (case_id, hearing_date, status)
VALUES (1, CURRENT_DATE, 'SCHEDULED');

-- Note: To use these test accounts, login with:
-- Username: admin, lawyer, judge, or civil
-- Password: #qwertyu
