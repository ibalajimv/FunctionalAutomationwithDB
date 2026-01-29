const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I add to knowledge base', async function() {
  await this.page.locator('//button[text()="Add to Knowledge Base"]').click();
  await this.page.locator('//input[@name="info"]').fill('Sample info');
  await this.page.locator('//button[text()="Save"]').click();
});

Then('the information should be stored', async function() {
  const storedInfo = this.page.locator('//div[text()="Sample info"]');
  await expect(storedInfo).toBeVisible();
});