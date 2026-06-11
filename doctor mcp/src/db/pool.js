const mysql = require('mysql2/promise');
const { env } = require('../config/env');

function assertValidDatabaseHost(host) {
  const invalidHostPatterns = [
    /mysql-production-xxxx/i,
    /your-mysql-host/i,
    /placeholder/i,
    /example/i
  ];

  if (invalidHostPatterns.some((pattern) => pattern.test(host))) {
    throw new Error(
      `DB_HOST is still a placeholder value (${host}). Set DB_HOST to the real MySQL hostname for your database before starting the server.`
    );
  }
}

assertValidDatabaseHost(env.DB_HOST);

const pool = mysql.createPool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  waitForConnections: true,
  connectionLimit: env.DB_CONNECTION_LIMIT,
  connectTimeout: env.DB_CONNECT_TIMEOUT,
  ssl: env.DB_SSL ? { rejectUnauthorized: false } : undefined,
  namedPlaceholders: true,
  timezone: 'Z'
});

async function verifyDatabaseConnection() {
  const connection = await pool.getConnection();

  try {
    await connection.ping();
  } finally {
    connection.release();
  }
}

module.exports = {
  pool,
  verifyDatabaseConnection
};
