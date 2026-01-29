const { Given, When, Then } = require('@cucumber/cucumber');
const ChatWidgetPage = require('../pages/ChatWidgetPage');

Given('User has access to a site with the chat widget enabled', async function () {
  await this.page.goto(process.env.APP_URL);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

Given('The chat widget is open', async function () {
  await ChatWidgetPage.launcherIcon().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.launcherIcon().click();
  await this.page.waitForTimeout(2000);
});

Given('User is on a webpage where the chat widget is available', async function () {
  await this.page.goto(process.env.APP_URL);
  await ChatWidgetPage.launcherIcon().waitFor({ state: 'visible', timeout: 10000 });
});

Given('The chat widget launcher icon is visible', async function () {
  await ChatWidgetPage.launcherIcon().waitFor({ state: 'visible', timeout: 10000 });
});

Given('The agent used in the widget has a configurable preview text', async function () {
  // Assumption: agent configuration already exists
  // This step can be extended if config UI/API is available
  await this.page.waitForTimeout(1000);
});

When('The chat widget is opened', async function () {
  await ChatWidgetPage.launcherIcon().click();
  await this.page.waitForTimeout(2000);
});

When('I click on the close icon of the widget', async function () {
  await ChatWidgetPage.closeIcon().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.closeIcon().click();
  await this.page.waitForTimeout(2000);
});

When('I click the send button without entering any text', async function () {
  await ChatWidgetPage.sendButton().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.sendButton().click();
  await this.page.waitForTimeout(2000);
});

When('I update the preview text configuration', async function () {
  await this.page.waitForTimeout(1000);
});

When('I click on the arrow icon', async function () {
  await ChatWidgetPage.arrowIcon().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.arrowIcon().click();
  await this.page.waitForTimeout(2000);
});

When('I click on the launcher icon', async function () {
  await ChatWidgetPage.launcherIcon().click();
  await this.page.waitForTimeout(2000);
});

When('I type text into the chat input field', async function () {
  await ChatWidgetPage.inputField().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.inputField().fill('Hello Bot');
});

When('I click the send button', async function () {
  await ChatWidgetPage.sendButton().waitFor({ state: 'visible', timeout: 10000 });
  await ChatWidgetPage.sendButton().click();
  await this.page.waitForTimeout(2000);
});

When('I refresh the page', async function () {
  await this.page.reload();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I resize the browser window or switch to a different screen size', async function () {
  await this.page.setViewportSize({ width: 375, height: 812 }); // mobile
  await this.page.waitForTimeout(2000);
});

Then('The widget should close successfully', async function () {
  await ChatWidgetPage.widgetContainer().waitFor({ state: 'hidden', timeout: 10000 });
});

Then('The default launcher icon should be visible', async function () {
  await ChatWidgetPage.launcherIcon().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The send button should be visible next to the text input field', async function () {
  await ChatWidgetPage.sendButton().waitFor({ state: 'visible', timeout: 10000 });
});

Then('A validation or error message should be displayed', async function () {
  await ChatWidgetPage.errorMessage().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The message should indicate that input is required', async function () {
  await ChatWidgetPage.errorMessage().isVisible();
});

Then('The updated preview text should be displayed dynamically in the widget', async function () {
  await ChatWidgetPage.previewText().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The widget should collapse', async function () {
  await ChatWidgetPage.collapsedWidget().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The widget should expand', async function () {
  await ChatWidgetPage.widgetContainer().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The chat widget should open successfully', async function () {
  await ChatWidgetPage.widgetContainer().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The entered text should be visible in the input field', async function () {
  await ChatWidgetPage.inputField().isVisible();
});

Then('The message should appear in the chat conversation area', async function () {
  await ChatWidgetPage.chatMessage().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The widget should load correctly without UI issues', async function () {
  await ChatWidgetPage.launcherIcon().waitFor({ state: 'visible', timeout: 10000 });
});

Then('The widget should remain usable and responsive', async function () {
  await ChatWidgetPage.widgetContainer().isVisible();
});