const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AgentsPage = require('../pages/Agents');

let agentsPage;

When('I click AgentNavButton', async function() {
  agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNavButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click AgentCreateButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentCreateButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

Then('I should see ChatBotAgent, OpsAgent and OpenLiveAgent are visible', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await expect(agentsPage.chatBotAgent()).toBeVisible();
  
  await agentsPage.opsAgent().waitFor({ state: 'visible', timeout: 10000 });
  await expect(agentsPage.opsAgent()).toBeVisible();
  
  await agentsPage.openLiveAgent().waitFor({ state: 'visible', timeout: 10000 });
  await expect(agentsPage.openLiveAgent()).toBeVisible();
});

When('I click ChatBotCreateButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.chatBotCreateButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I provide {int} characters in AgentNameField', async function(characterCount) {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNameField().fill('A'.repeat(characterCount));
});

Then('I should see the field validation message AgentNameValidation', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await expect(agentsPage.agentNameValidation()).toBeVisible();
});

When('I clear the field AgentNameField', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNameField().clear();
});

When('I provide valid input {string} in AgentNameField', async function(inputText) {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNameField().fill(newtesting23456);
});

When('I provide input {string} in Description', async function(inputText) {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.description().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.description().fill(newtesting12345);
});

When('I click ContinueButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.continueButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.continueButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I input random data on AgentNameField', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.agentNameField().fill(`Agent_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data on Description', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.description().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.description().fill(`Description_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data in TaskNameField', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.taskNameField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.taskNameField().fill(`Task_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I input random data in PromptField', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.promptField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.promptField().fill(`Prompt_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I click SaveButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.saveButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.saveButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click ConfigurationButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.configurationButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.configurationButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I enter random value in InputPreviewText', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.inputPreviewText().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.inputPreviewText().fill(`Preview_${Date.now()}_${Math.random().toString(36).slice(2)}`);
});

When('I click PublishButton', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.publishButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.publishButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I click ChatBotPopUpURL', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.chatBotPopUpURL().waitFor({ state: 'visible', timeout: 10000 });
  
  const pagePromise = this.context.waitForEvent('page');
  await agentsPage.chatBotPopUpURL().click();
  
  this.newPage = await pagePromise;
  await this.newPage.waitForLoadState('domcontentloaded');
});

When('I provide {string} in ChatbotField in the new tab', async function(text) {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await this.newPage.locator(agentsPage.chatbotField().selector).waitFor({ state: 'visible', timeout: 10000 });
  await this.newPage.locator(agentsPage.chatbotField().selector).fill(text);
});

When('I click ChatbotSubmit', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await this.newPage.locator(agentsPage.chatbotSubmit().selector).waitFor({ state: 'visible', timeout: 10000 });
  await this.newPage.locator(agentsPage.chatbotSubmit().selector).click();
  await this.newPage.waitForTimeout(3000);
});

Then('I should see the ReplyMessage is shown', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  const replyMessage = this.newPage.locator(agentsPage.replyMessage().selector);
  await replyMessage.waitFor({ state: 'visible', timeout: 15000 });
  await expect(replyMessage).toBeVisible();
});

When('I navigate to the Agents section', async function() {
  agentsPage = new AgentsPage(this.page);
  await agentsPage.agentNavButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.agentNavButton().click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I create a new ChatBot agent with valid details', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.agentCreateButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.agentCreateButton().click();
  await this.page.waitForTimeout(2000);
  
  await agentsPage.chatBotCreateButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.chatBotCreateButton().click();
  await this.page.waitForTimeout(2000);
  
  await agentsPage.agentNameField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.agentNameField().fill(`Agent_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  
  await agentsPage.description().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.description().fill(`Description_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  
  await agentsPage.continueButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.continueButton().click();
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I configure and save the ChatBot', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  
  await agentsPage.taskNameField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.taskNameField().fill(`Task_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  
  await agentsPage.promptField().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.promptField().fill(`Prompt_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  
  await agentsPage.saveButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.saveButton().click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I publish the ChatBot agent', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.publishButton().waitFor({ state: 'visible', timeout: 10000 });
  await agentsPage.publishButton().click();
  await this.page.waitForTimeout(3000);
  await this.page.waitForLoadState('networkidle').catch(() => {});
});

When('I open the published ChatBot', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await agentsPage.chatBotPopUpURL().waitFor({ state: 'visible', timeout: 10000 });
  
  const pagePromise = this.context.waitForEvent('page');
  await agentsPage.chatBotPopUpURL().click();
  
  this.newPage = await pagePromise;
  await this.newPage.waitForLoadState('domcontentloaded');
});

When('I send {string} to the ChatBot', async function(message) {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  await this.newPage.locator(agentsPage.chatbotField().selector).waitFor({ state: 'visible', timeout: 10000 });
  await this.newPage.locator(agentsPage.chatbotField().selector).fill(message);
  
  await this.newPage.locator(agentsPage.chatbotSubmit().selector).waitFor({ state: 'visible', timeout: 10000 });
  await this.newPage.locator(agentsPage.chatbotSubmit().selector).click();
  await this.newPage.waitForTimeout(3000);
});

Then('I should see a reply message', async function() {
  if (!agentsPage) agentsPage = new AgentsPage(this.page);
  const replyMessage = this.newPage.locator(agentsPage.replyMessage().selector);
  await replyMessage.waitFor({ state: 'visible', timeout: 15000 });
  await expect(replyMessage).toBeVisible();
});