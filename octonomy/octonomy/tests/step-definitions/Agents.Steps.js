const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AgentsPage = require('../pages/AgentsPage');

When('I click AgentNavButton', async function() {
  const agentNavButton = this.page.locator(AgentsPage.AgentNavButton);
  await agentNavButton.waitFor({ state: 'visible', timeout: 10000 });
  await agentNavButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I click AgentCreateButton', async function() {
  const agentCreateButton = this.page.locator(AgentsPage.AgentCreateButton);
  await agentCreateButton.waitFor({ state: 'visible', timeout: 10000 });
  await agentCreateButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

Then('I should see ChatBotAgent, OpsAgent and OpenLiveAgent are visible', async function() {
  // Verify ChatBotAgent is visible
  const chatBotAgent = this.page.locator(AgentsPage.ChatBotAgent);
  await chatBotAgent.waitFor({ state: 'visible', timeout: 10000 });
  await expect(chatBotAgent).toBeVisible();
  
  // Verify OpsAgent is visible
  const opsAgent = this.page.locator(AgentsPage.OpsAgent);
  await opsAgent.waitFor({ state: 'visible', timeout: 10000 });
  await expect(opsAgent).toBeVisible();
  
  // Verify OpenLiveAgent is visible
  const openLiveAgent = this.page.locator(AgentsPage.OpenLiveAgent);
  await openLiveAgent.waitFor({ state: 'visible', timeout: 10000 });
  await expect(openLiveAgent).toBeVisible();
});

When('I click ChatBotCreateButton', async function() {
  const chatBotCreateButton = this.page.locator(AgentsPage.ChatBotCreateButton);
  await chatBotCreateButton.waitFor({ state: 'visible', timeout: 10000 });
  await chatBotCreateButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I provide {int} characters in AgentNameField', async function(characterCount) {
  const agentNameField = this.page.locator(AgentsPage.AgentNameField);
  await agentNameField.waitFor({ state: 'visible', timeout: 10000 });
  const longText = 'A'.repeat(characterCount);
  await agentNameField.fill(longText);
  await this.page.waitForTimeout(1000);
});

Then('I should see the field validation message AgentNameValidation', async function() {
  const agentNameValidation = this.page.locator(AgentsPage.AgentNameValidation);
  await agentNameValidation.waitFor({ state: 'visible', timeout: 10000 });
  await expect(agentNameValidation).toBeVisible();
});

When('I clear the field AgentNameField', async function() {
  const agentNameField = this.page.locator(AgentsPage.AgentNameField);
  await agentNameField.waitFor({ state: 'visible', timeout: 10000 });
  await agentNameField.clear();
  await this.page.waitForTimeout(500);
});

When('I provide valid input {string} in AgentNameField', async function(inputText) {
  const agentNameField = this.page.locator(AgentsPage.AgentNameField);
  await agentNameField.waitFor({ state: 'visible', timeout: 10000 });
  await agentNameField.fill(inputText);
  await this.page.waitForTimeout(500);
});

When('I provide input {string} in Description', async function(inputText) {
  const descriptionField = this.page.locator(AgentsPage.Description);
  await descriptionField.waitFor({ state: 'visible', timeout: 10000 });
  await descriptionField.fill(inputText);
  await this.page.waitForTimeout(500);
});

When('I click ContinueButton', async function() {
  const continueButton = this.page.locator(AgentsPage.ContinueButton);
  await continueButton.waitFor({ state: 'visible', timeout: 10000 });
  await continueButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I input random data on AgentNameField', async function() {
  const agentNameField = this.page.locator(AgentsPage.AgentNameField);
  await agentNameField.waitFor({ state: 'visible', timeout: 10000 });
  const randomName = `Agent_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  await agentNameField.fill(randomName);
  await this.page.waitForTimeout(500);
});

When('I input random data on Description', async function() {
  const descriptionField = this.page.locator(AgentsPage.Description);
  await descriptionField.waitFor({ state: 'visible', timeout: 10000 });
  const randomDescription = `Test Description ${Date.now()}_${Math.random().toString(36).substring(7)}`;
  await descriptionField.fill(randomDescription);
  await this.page.waitForTimeout(500);
});

When('I input random data in TaskNameField', async function() {
  const taskNameField = this.page.locator(AgentsPage.TaskNameField);
  await taskNameField.waitFor({ state: 'visible', timeout: 10000 });
  const randomTaskName = `Task_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  await taskNameField.fill(randomTaskName);
  await this.page.waitForTimeout(500);
});

When('I input random data in PromptField', async function() {
  const promptField = this.page.locator(AgentsPage.PromptField);
  await promptField.waitFor({ state: 'visible', timeout: 10000 });
  const randomPrompt = `This is a test prompt ${Date.now()}_${Math.random().toString(36).substring(7)}`;
  await promptField.fill(randomPrompt);
  await this.page.waitForTimeout(500);
});

When('I click SaveButton', async function() {
  const saveButton = this.page.locator(AgentsPage.SaveButton);
  await saveButton.waitFor({ state: 'visible', timeout: 10000 });
  await saveButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I click ConfigurationButton', async function() {
  const configurationButton = this.page.locator(AgentsPage.ConfigurationButton);
  await configurationButton.waitFor({ state: 'visible', timeout: 10000 });
  await configurationButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I enter random value in InputPreviewText', async function() {
  const inputPreviewText = this.page.locator(AgentsPage.InputPreviewText);
  await inputPreviewText.waitFor({ state: 'visible', timeout: 10000 });
  const randomPreviewText = `Preview text ${Date.now()}_${Math.random().toString(36).substring(7)}`;
  await inputPreviewText.fill(randomPreviewText);
  await this.page.waitForTimeout(500);
});

When('I click PublishButton', async function() {
  const publishButton = this.page.locator(AgentsPage.PublishButton);
  await publishButton.waitFor({ state: 'visible', timeout: 10000 });
  await publishButton.click();
  await this.page.waitForTimeout(2000);
  await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

When('I click ChatBotPopUpURL', async function() {
  const chatBotPopUpURL = this.page.locator(AgentsPage.ChatBotPopUpURL);
  await chatBotPopUpURL.waitFor({ state: 'visible', timeout: 10000 });
  
  // Wait for new page promise before clicking
  const pagePromise = this.context.waitForEvent('page');
  
  // Click on the URL which should open in a new tab
  await chatBotPopUpURL.click();
  
  // Wait for the new page to be created
  this.newPage = await pagePromise;
  await this.newPage.waitForLoadState('domcontentloaded');
  await this.newPage.waitForTimeout(2000);
});

When('I provide {string} in ChatbotField in the new tab', async function(inputText) {
  if (!this.newPage) {
    // If newPage wasn't set, try to get it from context
    const pages = await this.context.pages();
    this.newPage = pages[pages.length - 1];
  }
  
  const chatbotField = this.newPage.locator(AgentsPage.ChatbotField);
  await chatbotField.waitFor({ state: 'visible', timeout: 15000 });
  await chatbotField.fill(inputText);
  await this.newPage.waitForTimeout(1000);
});

When('I click ChatbotSubmit', async function() {
  if (!this.newPage) {
    const pages = await this.context.pages();
    this.newPage = pages[pages.length - 1];
  }
  
  const chatbotSubmit = this.newPage.locator(AgentsPage.ChatbotSubmit);
  await chatbotSubmit.waitFor({ state: 'visible', timeout: 10000 });
  await chatbotSubmit.click();
  await this.newPage.waitForTimeout(3000);
  await this.newPage.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
});

Then('I should see the ReplyMessage is shown', async function() {
  if (!this.newPage) {
    const pages = await this.context.pages();
    this.newPage = pages[pages.length - 1];
  }
  
  const replyMessage = this.newPage.locator(AgentsPage.ReplyMessage);
  await replyMessage.waitFor({ state: 'visible', timeout: 15000 });
  await expect(replyMessage).toBeVisible();
});

