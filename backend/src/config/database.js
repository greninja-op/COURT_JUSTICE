const { Pool } = require('pg');
require('dotenv').config();

// Use environment variable for host, defaulting to 'postgres' for Docker
// When running in Docker, use 'postgres' (the service name)
// When running locally for development, use 'localhost'
const dbHost = process.env.DB_HOST || 'postgres';

const pool = new Pool({
  user: process.env.DB_USER || 'civiceye_user',
  host: dbHost,
  database: process.env.DB_NAME || 'civiceye',
  password: process.env.DB_PASSWORD || 'civiceye_pass',
  port: parseInt(process.env.DB_PORT || '5432'),
});

// Log connection info
console.log('📊 Database configuration:', {
  user: process.env.DB_USER || 'civiceye_user',
  host: dbHost,
  database: process.env.DB_NAME || 'civiceye',
  port: parseInt(process.env.DB_PORT || '5432')
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
