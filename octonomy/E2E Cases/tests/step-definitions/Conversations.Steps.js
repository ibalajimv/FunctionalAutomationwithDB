const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I select a conversation', async function() {
  await this.page.locator('//div[@class="conversation-item"]').first().click();
});

Then('I should see the conversation details', async function() {
  const details = this.page.locator('//div[@class="conversation-details"]');
  await expect(details).toBeVisible();
});