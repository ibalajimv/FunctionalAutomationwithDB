const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const TaskPage = require('../pages/Task');

When('I navigate to the task creation page', async function() {
  await this.page.locator('//button[text()="Tasks"]').click();
  await this.page.locator('//button[text()="Create Task"]').click();
});

When('I enter task name and description', async function() {
  await TaskPage.taskNameField().fill('Test Task');
  await TaskPage.taskDescriptionField().fill('Test Description');
});

When('I select a tool from shared connectors', async function() {
  await TaskPage.sharedConnectorChatwoot().click();
  await TaskPage.selectFirstToolShared().click();
});

When('I configure knowledge base settings', async function() {
  await TaskPage.taskAddKnowledgeBase().click();
  await TaskPage.taskKBDropdown().click();
  await TaskPage.taskKBSelectFromDropdown().click();
  await TaskPage.taskKbTopK().fill('5');
});

When('I set LLM strategy', async function() {
  await TaskPage.taskLlmStrategy().click();
  await TaskPage.taskLlmStrategyDropdownSelect();
});

When('I save the task', async function() {
  await TaskPage.taskSaveButton().click();
});

Then('the task should be created successfully', async function() {
  const successMsg = this.page.locator('//div[text()="Task created successfully"]');
  await expect(successMsg).toBeVisible();
});

Given('I have a task open', async function() {
  await this.page.locator('//div[@class="task-item"]').first().click();
});

When('I click to attach a file', async function() {
  await TaskPage.taskAttachFile().setInputFiles('/path/to/file.txt');
});

When('I select a file to upload', async function() {
  // Already handled in attach file
});

Then('the file should be attached to the task', async function() {
  const fileAttached = this.page.locator('//div[text()="file.txt"]');
  await expect(fileAttached).toBeVisible();
});