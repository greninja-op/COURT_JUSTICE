UPDATE users SET password_hash = '$2b$10$K0L7t5BCLRariun5gcCmG.pUBOqnoYGigGNcMjDeqR5HfEyIeLxgi' WHERE email = 'qwerty@gmail.com';
SELECT id, email, password_hash FROM users WHERE email = 'qwerty@gmail.com';
