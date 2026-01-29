const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I navigate to insights', async function() {
  await this.page.locator('//button[text()="Insights"]').click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

Then('I should see insights data', async function() {
  const data = this.page.locator('//div[@class="insights-data"]');
  await expect(data).toBeVisible();
});