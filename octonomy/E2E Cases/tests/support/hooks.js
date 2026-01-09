const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(60 * 1000);

BeforeAll(async function() {
  console.log('🚀 Starting test execution...');
  const screenshotsDir = path.join(process.cwd(), 'test-results', 'screenshots');
  const reportsDir = path.join(process.cwd(), 'reports');
  fs.mkdirSync(screenshotsDir, { recursive: true });
  fs.mkdirSync(reportsDir, { recursive: true });
});

Before(async function() {
  await this.initBrowser();
  console.log(`🌐 Browser initialized: ${this.browserName}`);
});

After(async function(scenario) {
  if (scenario.result?.status === 'FAILED') {
    await this.takeScreenshot(`failed-${scenario.pickle.name.replace(/\s+/g, '-')}`);
  }
  await this.closeBrowser();
  console.log('🔒 Browser closed');
});

AfterAll(async function() {
  console.log('✅ Test execution completed');
});
