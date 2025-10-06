const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { getTestData } = require('../HelperClass/dataHelper.js');
const { LoginPage } = require('../Pages/LoginPage');
const { expect } = require('chai');

let login;

Given('Admin is on Login Page',{ timeout: 30 * 1000 }, async function () {
    login = new LoginPage(this.page);
 await login.launchDemoApp();

});

When('Enters username and password and clicks on Sign in button', async function () {
  const getDataArray = getTestData();
  const getData = getDataArray[0]; 
  await login.loginToApplication(getData.username, getData.password);

});

Then('Admin logged in successfully', async function () {
  await login.successfullLogin();
  
});

