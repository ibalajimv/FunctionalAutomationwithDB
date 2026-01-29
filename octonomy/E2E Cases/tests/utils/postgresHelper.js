const { Client } = require('pg');
const DB_CONFIG = require('../config/database');

/**
 * Execute a database query
 * @param {string} query - SQL query string
 * @param {Array} params - Query parameters (optional)
 * @param {Object} customConfig - Custom database config (optional, overrides default)
 * @returns {Promise<Array>} Query results
 */
async function queryDB(query, params = [], customConfig = null) {
  const config = customConfig || DB_CONFIG;
  const client = new Client(config);
  try {
    await client.connect();
    const res = await client.query(query, params);
    return res.rows;
  } catch (error) {
    console.error('Database query error:', error.message);
    throw error;
  } finally {
    await client.end();
  }
}

/**
 * Get a single record by ID from a table
 * @param {string} tableName - Table name
 * @param {string|number} id - Record ID
 * @param {string} idColumn - ID column name (default: 'id')
 * @returns {Promise<Object|null>} Record or null if not found
 */
async function getRecordById(tableName, id, idColumn = 'id') {
  const query = `SELECT * FROM ${tableName} WHERE ${idColumn} = $1 LIMIT 1`;
  const results = await queryDB(query, [id]);
  return results.length > 0 ? results[0] : null;
}

/**
 * Get records by field value
 * @param {string} tableName - Table name
 * @param {string} fieldName - Field name
 * @param {any} fieldValue - Field value
 * @returns {Promise<Array>} Array of matching records
 */
async function getRecordsByField(tableName, fieldName, fieldValue) {
  const query = `SELECT * FROM ${tableName} WHERE ${fieldName} = $1`;
  return await queryDB(query, [fieldValue]);
}

/**
 * Verify a record exists in the database
 * @param {string} tableName - Table name
 * @param {Object} conditions - Object with field:value pairs to match
 * @returns {Promise<boolean>} True if record exists
 */
async function verifyRecordExists(tableName, conditions) {
  const keys = Object.keys(conditions);
  const values = Object.values(conditions);
  const whereClause = keys.map((key, index) => `${key} = $${index + 1}`).join(' AND ');
  const query = `SELECT COUNT(*) as count FROM ${tableName} WHERE ${whereClause}`;
  const results = await queryDB(query, values);
  return parseInt(results[0].count) > 0;
}

/**
 * Get the latest record from a table (by created_at or id)
 * @param {string} tableName - Table name
 * @param {string} orderBy - Column to order by (default: 'created_at')
 * @param {string} orderDirection - 'ASC' or 'DESC' (default: 'DESC')
 * @returns {Promise<Object|null>} Latest record or null
 */
async function getLatestRecord(tableName, orderBy = 'created_at', orderDirection = 'DESC') {
  const query = `SELECT * FROM ${tableName} ORDER BY ${orderBy} ${orderDirection} LIMIT 1`;
  const results = await queryDB(query);
  return results.length > 0 ? results[0] : null;
}

/**
 * Verify field value in database
 * @param {string} tableName - Table name
 * @param {Object} conditions - Conditions to find the record
 * @param {string} fieldName - Field name to verify
 * @param {any} expectedValue - Expected field value
 * @returns {Promise<boolean>} True if field value matches
 */
async function verifyFieldValue(tableName, conditions, fieldName, expectedValue) {
  const keys = Object.keys(conditions);
  const values = Object.values(conditions);
  const whereClause = keys.map((key, index) => `${key} = $${index + 1}`).join(' AND ');
  const query = `SELECT ${fieldName} FROM ${tableName} WHERE ${whereClause} LIMIT 1`;
  const results = await queryDB(query, values);
  
  if (results.length === 0) {
    return false;
  }
  
  const actualValue = results[0][fieldName];
  return actualValue === expectedValue || String(actualValue) === String(expectedValue);
}

module.exports = { 
  queryDB, 
  getRecordById, 
  getRecordsByField, 
  verifyRecordExists,
  getLatestRecord,
  verifyFieldValue
};