const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { 
  queryDB, 
  getRecordById, 
  getRecordsByField, 
  verifyRecordExists,
  getLatestRecord,
  verifyFieldValue
} = require('../utils/postgresHelper');

/**
 * Database verification step definitions
 * 
 * Usage examples in feature files:
 * 
 * Given I verify the record with id "123" exists in table "agents"
 * Then I should see the field "name" equals "Test Agent" in table "agents" where id is "123"
 * When I query the database "SELECT * FROM agents WHERE name = 'Test Agent'"
 * Then I should see the latest record in table "agents" has field "status" equals "active"
 */

Given('I verify the record with id {string} exists in table {string}', async function(id, tableName) {
  const record = await getRecordById(tableName, id);
  expect(record).not.toBeNull();
  this.lastDbRecord = record;
});

Given('I verify the record with id {int} exists in table {string}', async function(id, tableName) {
  const record = await getRecordById(tableName, id);
  expect(record).not.toBeNull();
  this.lastDbRecord = record;
});

When('I query the database {string}', async function(query) {
  this.lastDbQueryResult = await queryDB(query);
});

When('I get the latest record from table {string}', async function(tableName) {
  this.lastDbRecord = await getLatestRecord(tableName);
  expect(this.lastDbRecord).not.toBeNull();
});

When('I get records from table {string} where {string} equals {string}', async function(tableName, fieldName, fieldValue) {
  this.lastDbQueryResult = await getRecordsByField(tableName, fieldName, fieldValue);
});

Then('I should see the field {string} equals {string} in table {string} where id is {string}', 
  async function(fieldName, expectedValue, tableName, id) {
    const matches = await verifyFieldValue(tableName, { id }, fieldName, expectedValue);
    expect(matches).toBe(true);
  }
);

Then('I should see the field {string} equals {string} in table {string} where id is {int}', 
  async function(fieldName, expectedValue, tableName, id) {
    const matches = await verifyFieldValue(tableName, { id }, fieldName, expectedValue);
    expect(matches).toBe(true);
  }
);

Then('I should see the latest record in table {string} has field {string} equals {string}', 
  async function(tableName, fieldName, expectedValue) {
    const record = await getLatestRecord(tableName);
    expect(record).not.toBeNull();
    const matches = await verifyFieldValue(tableName, { id: record.id }, fieldName, expectedValue);
    expect(matches).toBe(true);
  }
);

Then('I should see the record exists in table {string} with conditions:', async function(tableName, dataTable) {
  const conditions = {};
  for (const row of dataTable.hashes()) {
    conditions[row.field] = row.value;
  }
  const exists = await verifyRecordExists(tableName, conditions);
  expect(exists).toBe(true);
});

Then('I should see the field {string} in the last query result equals {string}', async function(fieldName, expectedValue) {
  expect(this.lastDbQueryResult).toBeDefined();
  expect(this.lastDbQueryResult.length).toBeGreaterThan(0);
  const actualValue = this.lastDbQueryResult[0][fieldName];
  expect(String(actualValue)).toBe(String(expectedValue));
});

Then('I should see the last database record has field {string} equals {string}', async function(fieldName, expectedValue) {
  expect(this.lastDbRecord).toBeDefined();
  const actualValue = this.lastDbRecord[fieldName];
  expect(String(actualValue)).toBe(String(expectedValue));
});

Then('I should see {int} record\\(s\\) in the query result', async function(expectedCount) {
  expect(this.lastDbQueryResult).toBeDefined();
  expect(this.lastDbQueryResult.length).toBe(expectedCount);
});

Then('I should see at least {int} record\\(s\\) in the query result', async function(minCount) {
  expect(this.lastDbQueryResult).toBeDefined();
  expect(this.lastDbQueryResult.length).toBeGreaterThanOrEqual(minCount);
});

