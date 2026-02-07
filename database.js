const mysql = require('mysql2');
require('dotenv').config();

// Create MySQL connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'eportfolio_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const promisePool = pool.promise();

// Test database connection
const testConnection = async () => {
  try {
    const [rows] = await promisePool.query('SELECT 1 + 1 AS result');
    console.log('✅ MySQL Database: CONNECTED');
    return true;
  } catch (error) {
    console.error('❌ MySQL Database: CONNECTION FAILED');
    console.error('   Error:', error.message);
    console.error('   Please check:');
    console.error('   1. XAMPP MySQL is running');
    console.error('   2. Database name: eportfolio_db');
    console.error('   3. Username: root (default)');
    console.error('   4. Password: (empty by default)');
    return false;
  }
};

module.exports = { promisePool, testConnection };