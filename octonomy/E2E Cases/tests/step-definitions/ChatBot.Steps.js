const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I send a message to the chatbot', async function() {
  await this.page.locator('//input[@placeholder="Type your message"]').fill('Hello');
  await this.page.locator('//button[text()="Send"]').click();
});

Then('I should receive a response', async function() {
  const response = this.page.locator('//div[@class="chat-response"]');
  await expect(response).toBeVisible();
});