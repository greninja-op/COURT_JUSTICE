-- Update all test user passwords to '#qwertyu'
-- Hash: $2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm

UPDATE users 
SET password_hash = '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm'
WHERE email IN ('admin', 'judge', 'lawyer', 'civil');

-- Verify the update
SELECT email, role, full_name FROM users WHERE email IN ('admin', 'judge', 'lawyer', 'civil');
