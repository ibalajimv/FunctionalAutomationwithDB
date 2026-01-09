const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.context = null;
    this.page = null;
    this.browserName = options.parameters.browser || 'chromium';
  }

  async initBrowser() {
    let browserType;
    let launchOptions = {
      headless: process.env.HEADLESS !== 'false',
      slowMo: 100
    };
    
    if (this.browserName === 'firefox') {
      browserType = firefox;
    } else if (this.browserName === 'webkit') {
      browserType = webkit;
    } else if (this.browserName === 'chrome') {
      browserType = chromium;
      launchOptions.channel = 'chrome';
    } else {
      browserType = chromium;
    }
    
    this.browser = await browserType.launch(launchOptions);
    
    this.context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: true,
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });
    
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(30000);
    this.page.setDefaultNavigationTimeout(30000);
  }

  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async takeScreenshot(name) {
    if (this.page) {
      await this.page.screenshot({ 
        path: `test-results/screenshots/${name}-${Date.now()}.png`,
        fullPage: true 
      });
    }
  }
}

setWorldConstructor(CustomWorld);
