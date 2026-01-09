const BASE_URL = require('../config/baseUrl');
const CREDENTIALS = require('../config/credentials');
const SignInPage = require('../pages/SignInPage');
const MicrosoftAuthPage = require('../pages/MicrosoftAuthPage');

/**
 * Common login function that performs the complete Microsoft authentication flow
 * @param {Page} page - Playwright page object
 */
async function performLogin(page) {
  // Navigate to base URL
  await page.goto(BASE_URL);
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
  
  // Click Microsoft login button
  const signInButton = page.locator(SignInPage.signInWithMicrosoft);
  await signInButton.waitFor({ state: 'visible', timeout: 10000 });
  await signInButton.click();
  await page.waitForTimeout(2000);
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  
  // Enter email
  const emailInput = page.locator(MicrosoftAuthPage.emailInput);
  await emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await emailInput.fill(CREDENTIALS.email);
  await page.waitForTimeout(500);
  
  const nextButton = page.locator(MicrosoftAuthPage.nextButton).first();
  await nextButton.waitFor({ state: 'visible', timeout: 10000 });
  await nextButton.click();
  await page.waitForTimeout(2000);
  
  // Enter password
  const passwordInput = page.locator(MicrosoftAuthPage.passwordInput);
  await passwordInput.waitFor({ state: 'visible', timeout: 15000 });
  await passwordInput.fill(CREDENTIALS.password);
  await page.waitForTimeout(500);
  
  const nextButton2 = page.locator(MicrosoftAuthPage.nextButton).first();
  await nextButton2.waitFor({ state: 'visible', timeout: 10000 });
  await nextButton2.click();
  await page.waitForTimeout(2000);
  
  // Click Yes if present
  await page.waitForTimeout(3000);
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  
  const yesButton = page.locator(MicrosoftAuthPage.yesButton);
  const isVisible = await yesButton.isVisible({ timeout: 10000 }).catch(() => false);
  
  if (isVisible) {
    await yesButton.click();
    await page.waitForTimeout(2000);
  }
  
  // Wait for redirect to conversations page
  await page.waitForTimeout(5000);
  await page.waitForURL(url => url.includes('/conversations'), { timeout: 30000 }).catch(() => {});
}

module.exports = {
  performLogin
};

