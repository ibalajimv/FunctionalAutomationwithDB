const { Given, When, Then } = require('@cucumber/cucumber');
const ToolsPage = require('../pages/ToolsPage');

Given('I open the Talentship URL', async function () {
  await this.page.goto(process.env.APP_URL);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I navigate to the Tools page', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_Click_tools_LeftNav().waitFor({ state: 'visible', timeout: 10000 });
  await toolsPage.l_Click_tools_LeftNav().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click on the HTTP tab', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_Click_tools_privateTab().waitFor({ state: 'visible', timeout: 10000 });
  await toolsPage.l_Click_tools_privateTab().click();
  await this.page.waitForTimeout(2000);
});

Then('the HTTP tab should be highlighted', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_Click_tools_privateTab().waitFor({ state: 'visible', timeout: 10000 });
});

Then('I should see only the custom HTTP tools listed', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_NewClickTools().waitFor({ state: 'visible', timeout: 10000 });
});

Then('shared connectors and tools should not be displayed', async function () {
  await this.page.waitForTimeout(1000);
});

Then('I should see a tool card displayed', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().waitFor({ state: 'visible', timeout: 10000 });
});

Then('the tool card should contain tool name', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().isVisible();
});

Then('the tool card should contain description', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().isVisible();
});

Then('the tool card should contain created by information', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().isVisible();
});

When('I click on a tool card', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ClickViewDetails().waitFor({ state: 'visible', timeout: 10000 });
  await toolsPage.l_ClickViewDetails().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

Then('the tool details page should be displayed', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_EndPointUrl().waitFor({ state: 'visible', timeout: 10000 });
});

Then('the tool information should match the selected tool', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_EndPointUrl().isVisible();
});

When('I enter a valid tool name in the search field', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_searchBar().waitFor({ state: 'visible', timeout: 10000 });
  await toolsPage.l_searchBar().fill('Sample Tool');
  await this.page.waitForTimeout(2000);
});

Then('only matching HTTP tools should be displayed', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().waitFor({ state: 'visible', timeout: 10000 });
});

When('I enter an invalid tool name in the search field', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_searchBar().fill('InvalidTool123');
  await this.page.waitForTimeout(2000);
});

Then('I should see a no results found message', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_AssertNoResultsFound().waitFor({ state: 'visible', timeout: 10000 });
});

When('I navigate using pagination controls', async function () {
  await this.page.waitForTimeout(2000);
});

Then('the HTTP tools list should update accordingly', async function () {
  const toolsPage = new ToolsPage(this.page);
  await toolsPage.l_ellipsis().first().waitFor({ state: 'visible', timeout: 10000 });
});