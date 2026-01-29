const { When, Then, Given } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I click the left navigation connector button', async function() {
  await this.page.locator('//button[text()="Connectors"]').click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click the HTTP connector button', async function() {
  await this.page.locator('//button[text()="HTTP"]').click();
});

When('I enter connector name {string} in the search box', async function(connectorName) {
  await this.page.locator('//input[@placeholder="Search connectors"]').fill(connectorName);
});

When('I wait for {string} milliseconds', async function(milliseconds) {
  await this.page.waitForTimeout(parseInt(milliseconds));
});

When('I click the connector ellipsis (3 dots)', async function() {
  await this.page.locator('//button[@aria-label="More options"]').click();
});

When('I click the edit connector button', async function() {
  await this.page.locator('//button[text()="Edit"]').click();
});

When('I edit the username with {string}', async function(username) {
  await this.page.locator('//input[@name="username"]').fill(username);
});

When('I edit the password with {string}', async function(password) {
  await this.page.locator('//input[@name="password"]').fill(password);
});

When('I click the update button', async function() {
  await this.page.locator('//button[text()="Update"]').click();
});

Then('I should see the connector update message {string}', async function(message) {
  const notification = this.page.locator(`//div[text()="${message}"]`);
  await expect(notification).toBeVisible();
});

Given('I am on the connectors page', async function() {
  // Assuming navigation to connectors page
  await this.page.locator('//button[text()="Connectors"]').click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click on the Connector left navigation', async function() {
  await this.page.locator('//button[text()="Connectors"]').click();
});

When('I select HTTP connector type', async function() {
  await this.page.locator('//button[text()="HTTP"]').click();
});

When('I click on Create connector', async function() {
  await this.page.locator('//button[text()="Create Connector"]').click();
});

When('I enter connector name {string}', async function(name) {
  await this.page.locator('//input[@name="connectorName"]').fill(name);
});

When('I enter web URL {string}', async function(url) {
  await this.page.locator('//input[@name="webUrl"]').fill(url);
});

When('I select a category', async function() {
  await this.page.locator('//select[@name="category"]').selectOption('Default');
});

When('I select Authentication Method as {string}', async function(method) {
  await this.page.locator('//select[@name="authMethod"]').selectOption(method);
});

When('I enter Base URL {string}', async function(url) {
  await this.page.locator('//input[@name="baseUrl"]').fill(url);
});

When('I enter Access Token {string}', async function(token) {
  await this.page.locator('//input[@name="accessToken"]').fill(token);
});

When('I create the connector', async function() {
  await this.page.locator('//button[text()="Create"]').click();
});

Then('I should see a success message', async function() {
  const successMsg = this.page.locator('//div[@class="success-message"]');
  await expect(successMsg).toBeVisible();
});

When('I search for connector {string}', async function(name) {
  await this.page.locator('//input[@placeholder="Search"]').fill(name);
});

When('I open connector options', async function() {
  await this.page.locator('//button[@aria-label="Options"]').click();
});

When('I remove the connector', async function() {
  await this.page.locator('//button[text()="Remove"]').click();
});

When('I confirm connector deletion', async function() {
  await this.page.locator('//button[text()="Confirm"]').click();
});

Then('the connector {string} should not be visible in search results', async function(name) {
  const connector = this.page.locator(`//div[text()="${name}"]`);
  await expect(connector).not.toBeVisible();
});