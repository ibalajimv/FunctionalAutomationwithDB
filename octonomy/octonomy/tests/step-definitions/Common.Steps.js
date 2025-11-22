const { Given } = require('@cucumber/cucumber');
const { performLogin } = require('../utils/loginHelper');

Given('I am on the login page', async function() {
  await performLogin(this.page);
});

Given('I am logged in', async function() {
  await performLogin(this.page);
});

