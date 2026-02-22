-- Migration for Judge Dashboard features
-- Adds is_urgent column and VERDICT_PENDING status

-- Add is_urgent column to cases table
ALTER TABLE cases 
ADD COLUMN IF NOT EXISTS is_urgent BOOLEAN DEFAULT FALSE;

-- Update the status check constraint to include VERDICT_PENDING
ALTER TABLE cases 
DROP CONSTRAINT IF EXISTS cases_status_check;

ALTER TABLE cases 
ADD CONSTRAINT cases_status_check 
CHECK (status IN ('FILED', 'HEARING', 'VERDICT_PENDING', 'DISPOSED', 'CLOSED'));

-- Add index for urgent cases
CREATE INDEX IF NOT EXISTS idx_cases_urgent ON cases(is_urgent) WHERE is_urgent = TRUE;

-- Update some sample cases to VERDICT_PENDING for testing
UPDATE cases 
SET status = 'VERDICT_PENDING' 
WHERE id IN (
  SELECT c.id 
  FROM cases c
  JOIN hearings h ON c.id = h.case_id
  WHERE c.status = 'HEARING'
  LIMIT 3
);

-- Mark some cases as urgent for testing
UPDATE cases 
SET is_urgent = TRUE 
WHERE id IN (
  SELECT id FROM cases 
  WHERE status IN ('FILED', 'HEARING')
  LIMIT 2
);

SELECT 'Judge Dashboard migration completed successfully!' as message;
