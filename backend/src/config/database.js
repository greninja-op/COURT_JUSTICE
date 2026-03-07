const { Pool } = require('pg');
require('dotenv').config();

// DB_MODE: 'local' (Docker/localhost) or 'cloud' (Supabase)
const dbMode = process.env.DB_MODE || 'local';
const dbHost = process.env.DB_HOST || (dbMode === 'local' ? 'postgres' : 'localhost');
const useSSL = process.env.DB_SSL === 'true' || dbMode === 'cloud';

const poolConfig = {
  user: process.env.DB_USER || 'civiceye_user',
  host: dbHost,
  database: process.env.DB_NAME || 'civiceye',
  password: process.env.DB_PASSWORD || 'civiceye_pass',
  port: parseInt(process.env.DB_PORT || '5432'),
};

// Enable SSL for cloud connections (Supabase requires it)
if (useSSL) {
  poolConfig.ssl = { rejectUnauthorized: false };
}

const pool = new Pool(poolConfig);

// Log connection info
console.log(`📊 Database [${dbMode.toUpperCase()}]:`, {
  user: poolConfig.user,
  host: poolConfig.host,
  database: poolConfig.database,
  port: poolConfig.port,
  ssl: useSSL ? 'enabled' : 'disabled'
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
