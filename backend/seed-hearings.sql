-- Add sample hearings for testing Judge Calendar heatmap
-- This creates hearings across February 2026 with varying workloads

-- Create additional sample cases first
INSERT INTO cases (cnr_number, petitioner_id, petitioner_name, respondent_name, lawyer_id, judge_id, status, filing_date, case_type)
VALUES 
  ('KL-HC-2026-002', 4, 'Sunita Menon', 'State of Kerala', 3, 2, 'HEARING', '2026-01-15', 'CIVIL'),
  ('KL-HC-2026-003', 4, 'Kumar Industries', 'Tax Department', 3, 2, 'HEARING', '2026-01-20', 'CIVIL'),
  ('KL-HC-2026-004', 4, 'Lakshmi Nair', 'Municipal Corporation', 3, 2, 'HEARING', '2026-01-25', 'CIVIL'),
  ('KL-HC-2026-005', 4, 'Vijay Traders', 'Bank of India', 3, 2, 'HEARING', '2026-01-28', 'CIVIL'),
  ('KL-HC-2026-006', 4, 'Anand Pillai', 'Insurance Company', 3, 2, 'HEARING', '2026-02-01', 'CIVIL'),
  ('KL-HC-2026-007', 4, 'Meera Textiles', 'Labour Union', 3, 2, 'HEARING', '2026-02-01', 'CIVIL'),
  ('KL-HC-2026-008', 4, 'Ravi Kumar', 'Property Developer', 3, 2, 'HEARING', '2026-02-01', 'CIVIL'),
  ('KL-HC-2026-009', 4, 'Sita Enterprises', 'Customs Department', 3, 2, 'HEARING', '2026-02-01', 'CIVIL'),
  ('KL-HC-2026-010', 4, 'Mohan & Sons', 'Electricity Board', 3, 2, 'HEARING', '2026-02-01', 'CIVIL')
ON CONFLICT (cnr_number) DO NOTHING;

-- Low traffic day (Feb 3, 2026 - 5 hearings - Green)
INSERT INTO hearings (case_id, hearing_date, hearing_time, status, judge_notes)
VALUES 
  (2, '2026-02-03', '10:00', 'SCHEDULED', 'First hearing'),
  (3, '2026-02-03', '11:00', 'SCHEDULED', 'Document verification'),
  (4, '2026-02-03', '12:00', 'SCHEDULED', 'Arguments'),
  (5, '2026-02-03', '14:00', 'SCHEDULED', 'Cross examination'),
  (6, '2026-02-03', '15:30', 'SCHEDULED', 'Final arguments');

-- Moderate load day (Feb 5, 2026 - 15 hearings - Orange)
INSERT INTO hearings (case_id, hearing_date, hearing_time, status, judge_notes)
VALUES 
  (1, '2026-02-05', '09:30', 'SCHEDULED', 'Preliminary hearing'),
  (2, '2026-02-05', '10:00', 'SCHEDULED', 'Evidence submission'),
  (3, '2026-02-05', '10:30', 'SCHEDULED', 'Witness testimony'),
  (4, '2026-02-05', '11:00', 'SCHEDULED', 'Document review'),
  (5, '2026-02-05', '11:30', 'SCHEDULED', 'Arguments'),
  (6, '2026-02-05', '12:00', 'SCHEDULED', 'Cross examination'),
  (7, '2026-02-05', '14:00', 'SCHEDULED', 'Expert witness'),
  (8, '2026-02-05', '14:30', 'SCHEDULED', 'Rebuttal'),
  (9, '2026-02-05', '15:00', 'SCHEDULED', 'Final arguments'),
  (10, '2026-02-05', '15:30', 'SCHEDULED', 'Closing statements'),
  (1, '2026-02-05', '16:00', 'SCHEDULED', 'Additional hearing'),
  (2, '2026-02-05', '16:30', 'SCHEDULED', 'Follow-up'),
  (3, '2026-02-05', '17:00', 'SCHEDULED', 'Review'),
  (4, '2026-02-05', '17:30', 'SCHEDULED', 'Clarifications'),
  (5, '2026-02-05', '18:00', 'SCHEDULED', 'Final review');

-- Overloaded day (Feb 10, 2026 - 25 hearings - Red)
INSERT INTO hearings (case_id, hearing_date, hearing_time, status, judge_notes)
VALUES 
  (1, '2026-02-10', '09:00', 'SCHEDULED', 'Case 1'),
  (2, '2026-02-10', '09:20', 'SCHEDULED', 'Case 2'),
  (3, '2026-02-10', '09:40', 'SCHEDULED', 'Case 3'),
  (4, '2026-02-10', '10:00', 'SCHEDULED', 'Case 4'),
  (5, '2026-02-10', '10:20', 'SCHEDULED', 'Case 5'),
  (6, '2026-02-10', '10:40', 'SCHEDULED', 'Case 6'),
  (7, '2026-02-10', '11:00', 'SCHEDULED', 'Case 7'),
  (8, '2026-02-10', '11:20', 'SCHEDULED', 'Case 8'),
  (9, '2026-02-10', '11:40', 'SCHEDULED', 'Case 9'),
  (10, '2026-02-10', '12:00', 'SCHEDULED', 'Case 10'),
  (1, '2026-02-10', '14:00', 'SCHEDULED', 'Case 11'),
  (2, '2026-02-10', '14:20', 'SCHEDULED', 'Case 12'),
  (3, '2026-02-10', '14:40', 'SCHEDULED', 'Case 13'),
  (4, '2026-02-10', '15:00', 'SCHEDULED', 'Case 14'),
  (5, '2026-02-10', '15:20', 'SCHEDULED', 'Case 15'),
  (6, '2026-02-10', '15:40', 'SCHEDULED', 'Case 16'),
  (7, '2026-02-10', '16:00', 'SCHEDULED', 'Case 17'),
  (8, '2026-02-10', '16:20', 'SCHEDULED', 'Case 18'),
  (9, '2026-02-10', '16:40', 'SCHEDULED', 'Case 19'),
  (10, '2026-02-10', '17:00', 'SCHEDULED', 'Case 20'),
  (1, '2026-02-10', '17:20', 'SCHEDULED', 'Case 21'),
  (2, '2026-02-10', '17:40', 'SCHEDULED', 'Case 22'),
  (3, '2026-02-10', '18:00', 'SCHEDULED', 'Case 23'),
  (4, '2026-02-10', '18:20', 'SCHEDULED', 'Case 24'),
  (5, '2026-02-10', '18:40', 'SCHEDULED', 'Case 25');

-- Additional scattered hearings for variety
INSERT INTO hearings (case_id, hearing_date, hearing_time, status, judge_notes)
VALUES 
  (6, '2026-02-12', '10:00', 'SCHEDULED', 'Regular hearing'),
  (7, '2026-02-12', '11:00', 'SCHEDULED', 'Follow-up'),
  (8, '2026-02-15', '10:00', 'SCHEDULED', 'Evidence review'),
  (9, '2026-02-15', '14:00', 'SCHEDULED', 'Arguments'),
  (10, '2026-02-15', '15:00', 'SCHEDULED', 'Cross examination'),
  (1, '2026-02-18', '10:00', 'SCHEDULED', 'Final hearing'),
  (2, '2026-02-20', '10:00', 'SCHEDULED', 'Judgment preparation'),
  (3, '2026-02-25', '10:00', 'SCHEDULED', 'Closing arguments'),
  (4, '2026-02-25', '14:00', 'SCHEDULED', 'Final review'),
  (5, '2026-02-28', '10:00', 'SCHEDULED', 'Month-end hearing');

-- Success message
SELECT 'Sample hearings created successfully for Judge Calendar testing!' as message;
