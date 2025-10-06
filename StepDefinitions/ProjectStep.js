const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { ProjectPage } = require('../Pages/ProjectPage');
const { expect } = require('@playwright/test');

setDefaultTimeout(30000); // 30 seconds

let  projectPage;
//click on the navigation button for particular task
When('Navigate to Web Application', async function () {
   projectPage = new ProjectPage(this.page);
  
    await projectPage.click_Web_Navigation_Button();
});

Then(/^verify "(.*)" is in the "(.*)"$/, async function (task, column) {
    console.log("Checking Task:", task);
    console.log("Inside Column:", column);
      this.currentTaskName = task;
    await projectPage.verifyTaskInColumn(task, column);
});
 
Then(/^confirm tags "(.*)"$/, async function (confirmTags) {
  await projectPage.verifyTagsForTask(this.currentTaskName, confirmTags);
});

When('Navigate to Mobile Application', async function () {
    
    await projectPage.click_Mobile_Navigation_Button();
});
