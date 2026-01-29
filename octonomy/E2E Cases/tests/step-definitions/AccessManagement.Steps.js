const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const AccessManagementLocators = require('../pages/AccessManagement');

let access;

Given('I am on the reports page', async function () {
  access = new AccessManagementLocators(this.page);
  await this.page.waitForURL('**/reports'); 
});

When('I navigate to access management', async function () {
  await access.L_ClickAcessManagementLeftNav().click();
});

When('I navigate to the Access Management page', async function () {
  await access.L_ClickAcessManagementLeftNav().click();
});

Then('I should see access options', async function () {
  await expect(access.L_AM_HeaderText()).toBeVisible();
  await expect(access.L_VerifyAllUserCardText()).toBeVisible();
});

When('I enter {string} in the search box', async function (searchText) {
  await access.L_EnterSearchText().fill(searchText);
  await this.page.keyboard.press('Enter'); 
});

Then('I should see {string} displayed in the access management table', async function (expectedName) {
  const nameElement = access.L_VerifySearchText();
  await expect(nameElement).toContainText(expectedName);
});