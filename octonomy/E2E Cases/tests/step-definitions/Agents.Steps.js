const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AgentsPage = require('../pages/AgentsPage');

When('I click AgentNavButton', async function() {
  await AgentsPage.agentNavButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentNavButton().click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click AgentCreateButton', async function() {
  await AgentsPage.agentCreateButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentCreateButton().click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

Then('I should see ChatBotAgent, OpsAgent and OpenLiveAgent are visible', async function() {
  await AgentsPage.chatBotAgent().waitFor({ state: 'visible', timeout: 10000 });
  await expect(AgentsPage.chatBotAgent()).toBeVisible();
  
  await AgentsPage.opsAgent().waitFor({ state: 'visible', timeout: 10000 });
  await expect(AgentsPage.opsAgent()).toBeVisible();
  
  await AgentsPage.openLiveAgent().waitFor({ state: 'visible', timeout: 10000 });
  await expect(AgentsPage.openLiveAgent()).toBeVisible();
});

When('I click ChatBotCreateButton', async function() {
  await AgentsPage.chatBotCreateButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.chatBotCreateButton().click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I provide {int} characters in AgentNameField', async function(characterCount) {
  await AgentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentNameField().fill('A'.repeat(characterCount));
});

Then('I should see the field validation message AgentNameValidation', async function() {
  await AgentsPage.agentNameValidation().waitFor({ state: 'visible', timeout: 10000 });
  await expect(AgentsPage.agentNameValidation()).toBeVisible();
});

When('I clear the field AgentNameField', async function() {
  await AgentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentNameField().clear();
});

When('I provide valid input {string} in AgentNameField', async function(inputText) {
  await AgentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentNameField().fill(inputText);
});

When('I provide input {string} in Description', async function(inputText) {
  await AgentsPage.description().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.description().fill(inputText);
});

When('I click ContinueButton', async function() {
  await AgentsPage.continueButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.continueButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I input random data on AgentNameField', async function() {
  await AgentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.agentNameField().fill(`Agent_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data on Description', async function() {
  await AgentsPage.description().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.description().fill(`Description_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data in TaskNameField', async function() {
  await AgentsPage.taskNameField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.taskNameField().fill(`Task_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data in PromptField', async function() {
  await AgentsPage.promptField().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.promptField().fill(`Prompt_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I click SaveButton', async function() {
  await AgentsPage.saveButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.saveButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click ConfigurationButton', async function() {
  await AgentsPage.configurationButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.configurationButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I enter random value in InputPreviewText', async function() {
  await AgentsPage.inputPreviewText().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.inputPreviewText().fill(`Preview_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I click PublishButton', async function() {
  await AgentsPage.publishButton().waitFor({ state: 'visible', timeout: 10000 });
  await AgentsPage.publishButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click ChatBotPopUpURL', async function() {
  await AgentsPage.chatBotPopUpURL().waitFor({ state: 'visible', timeout: 10000 });
  
  const pagePromise = this.context.waitForEvent('page');
  await AgentsPage.chatBotPopUpURL().click();
  
  this.newPage = await pagePromise;
  await this.newPage.waitForLoadState('domcontentloaded');
});

When('I provide {string} in ChatbotField in the new tab', async function(text) {
  const chatbotField = AgentsPage.chatbotField().locator;
  await this.newPage.locator(AgentsPage.chatbotField().selector).fill(text);
});

When('I click ChatbotSubmit', async function() {
  await this.newPage.locator(AgentsPage.chatbotSubmit().selector).click();
  await this.newPage.waitForTimeout(3000);
});

Then('I should see the ReplyMessage is shown', async function() {
  const replyMessage = this.newPage.locator(AgentsPage.replyMessage().selector);
  await replyMessage.waitFor({ state: 'visible', timeout: 15000 });
  await expect(replyMessage).toBeVisible();
});