const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const BASE_URL = require('../config/baseUrl');
const CREDENTIALS = require('../config/credentials');
const SignInPage = require('../pages/SignInPage');
const MicrosoftAuthPage = require('../pages/MicrosoftAuthPage');

Given('I open the Talentship URL', async function() {
  await this.page.goto(BASE_URL);
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.waitForTimeout(1000);
});

When('I click the Microsoft login button', async function() {
  const signInButton = this.page.locator(SignInPage.signInWithMicrosoft);
  await signInButton.waitFor({ state: 'visible', timeout: 10000 });
  await signInButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I enter email and click next', async function() {
  const emailInput = this.page.locator(MicrosoftAuthPage.emailInput);
  await emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await emailInput.fill(CREDENTIALS.email);
  await this.page.waitForTimeout(500);
  
  const nextButton = this.page.locator(MicrosoftAuthPage.nextButton).first();
  await nextButton.waitFor({ state: 'visible', timeout: 10000 });
  await nextButton.click();
  await this.page.waitForTimeout(2000);
});

When('I enter password and click next', async function() {
  const passwordInput = this.page.locator(MicrosoftAuthPage.passwordInput);
  await passwordInput.waitFor({ state: 'visible', timeout: 15000 });
  await passwordInput.fill(CREDENTIALS.password);
  await this.page.waitForTimeout(500);
  
  const nextButton = this.page.locator(MicrosoftAuthPage.nextButton).first();
  await nextButton.waitFor({ state: 'visible', timeout: 10000 });
  await nextButton.click();
  await this.page.waitForTimeout(2000);
});

When('I click Yes on the next page', async function() {
  await this.page.waitForTimeout(3000);
  await this.page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  
  const yesButton = this.page.locator(MicrosoftAuthPage.yesButton);
  const isVisible = await yesButton.isVisible({ timeout: 10000 }).catch(() => false);
  
  if (isVisible) {
    await yesButton.click();
    await this.page.waitForTimeout(2000);
  }
});

Then('I should be redirected to the conversations page', async function() {
  await this.page.waitForTimeout(5000);
  
  try {
    await this.page.waitForURL(url => url.includes('/conversations'), { timeout: 30000 });
  } catch (error) {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/conversations')) {
      await this.page.screenshot({ path: 'test-results/screenshots/redirect-failed.png' });
      throw new Error(`Expected /conversations in URL but got: ${currentUrl}`);
    }
  }
  
  const finalUrl = this.page.url();
  expect(finalUrl).toContain('talentship.test.octonomy.ai/conversations');
});