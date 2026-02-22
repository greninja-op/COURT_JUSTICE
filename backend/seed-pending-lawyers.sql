-- Add sample pending lawyers for Admin Dashboard testing

-- Insert pending lawyer 1
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('pending.lawyer1@example.com', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'LAWYER', 'Adv. Ramesh Kumar', '9876543220', FALSE)
ON CONFLICT (email) DO NOTHING;

-- Insert pending lawyer 2
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('pending.lawyer2@example.com', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'LAWYER', 'Adv. Sunita Menon', '9876543221', FALSE)
ON CONFLICT (email) DO NOTHING;

-- Insert pending lawyer 3
INSERT INTO users (email, password_hash, role, full_name, phone, is_verified)
VALUES ('pending.lawyer3@example.com', '$2b$10$ZiMwqe34ojbdrUjJ4Sao1O//PRGmXB94xVbwH7lp1zYY68YNE8bJm', 'LAWYER', 'Adv. Vijay Sharma', '9876543222', FALSE)
ON CONFLICT (email) DO NOTHING;

-- Add lawyer stats for pending lawyers
INSERT INTO lawyer_stats (user_id, bar_council_id, total_cases, wins, losses, win_rate)
SELECT id, 'BAR/KL/2024/' || LPAD(id::text, 5, '0'), 0, 0, 0, 0.00
FROM users 
WHERE email IN ('pending.lawyer1@example.com', 'pending.lawyer2@example.com', 'pending.lawyer3@example.com')
ON CONFLICT (user_id) DO NOTHING;

SELECT 'Pending lawyers created successfully for Admin Dashboard testing!' as message;
