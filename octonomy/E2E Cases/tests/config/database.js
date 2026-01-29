const DB_CONFIG = {
  host: process.env.DB_HOST || 'qs-test-ec1-test-rds-v2.cnycc4ekqugt.eu-central-1.rds.amazonaws.com',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'testuser',
  password: process.env.DB_PASSWORD || 'CwhSuYBNRjoHrFx',
  database: process.env.DB_NAME || 'postgres',
  // AWS RDS requires SSL - try different SSL configurations if connection fails
  ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false },
  // Connection timeout settings
  connectionTimeoutMillis: 10000,
  query_timeout: 10000
};

module.exports = DB_CONFIG;

