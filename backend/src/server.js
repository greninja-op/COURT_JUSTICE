const express = require('express');
const cors = require('cors');
const db = require('./config/database');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'CivicEye Backend' });
});

// Test database connection (from 1.md instructions)
app.get('/test-db', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json({ 
      message: 'Database is working!', 
      server_time: result.rows[0].now 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database Error' });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'Online', 
    system: 'Court Justice API v1.0',
    endpoints: {
      health: '/health',
      testDb: '/test-db',
      auth: '/api/auth/*',
      cases: '/api/cases/*',
      lawyer: '/api/lawyer/*',
      judge: '/api/judge/*',
      admin: '/api/admin/*',
      ai: '/api/ai/*'
    }
  });
});

// Routes (Phase 3: Using new controller-based auth, Phase 4: Using controller-based cases)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/cases', require('./routes/caseRoutes')); // Phase 4 controller-based
app.use('/api/dashboard', require('./routes/dashboardRoutes')); // Dashboard metrics
app.use('/api/notices', require('./routes/noticeRoutes')); // Notices management
app.use('/api/users', require('./routes/userRoutes')); // User profile management
app.use('/api/lawyer', require('./routes/lawyer'));
app.use('/api/judge', require('./routes/judge'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/ai', require('./routes/ai')); // Phase 7: AI proxy routes

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Court Justice Backend running on port ${PORT}`);
});
