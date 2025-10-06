const { expect } = require('@playwright/test');
class ProjectPage{

constructor(page) {
        this.page = page;
        //this.navigationButtonWeb = page.locator('h2', { hasText: 'Web Application' });
        
    }
async click_Web_Navigation_Button() {
    const projectButton = this.page.locator('h2', { hasText: 'Web Application' });
     await projectButton.click();
 }
 async click_Mobile_Navigation_Button (){
     // Use getByRole which checks visible text inside button
     const projectButton = this.page.locator(`xpath=//h2[normalize-space()='Mobile Application']`);
  await projectButton.click();
 }

    
async verifyTaskInColumn(taskName, columnName) {
    // 1️⃣ Find the column container by h2 text
    const columnContainer = this.page.locator(`xpath=//div[h2[text()='${columnName}']]`);

    // 2️⃣ Find the task inside that column container
    const task = columnContainer.locator(`h3:has-text("${taskName}")`);

    // 3️⃣ Wait for column and task to appear
    await columnContainer.waitFor({ state: 'visible', timeout: 10000 });
    await task.waitFor({ state: 'visible', timeout: 10000 });

    // 4️⃣ Assert the task is visible
    await expect(task).toBeVisible();
}

async verifyTagsForTask(taskName, confirmTags) {
  console.log(`Verifying tags for task: ${taskName}`);
  console.log(`Expected tags: ${confirmTags}`);

  // Split by comma only → supports multi-word tags
  const expectedTags = confirmTags.split(',').map(tag => tag.trim()).filter(tag => tag);

  // Locate the task container
  const taskContainer = this.page.locator(`h3:has-text("${taskName}")`).locator('..');
   // const taskContainer = this.page.locator(`//h3[text()='${taskName}']/parent::div/following-sibling::div[1]`);
  // Locate all tag spans inside that container
  const tagElements = taskContainer.locator('div span');

  // Get visible tag texts
  const actualTags = (await tagElements.allInnerTexts()).map(tag => tag.trim());
  console.log("Actual tags found:", actualTags);

  // Verify that every expected tag appears in actual tags
  for (const tag of expectedTags) {
    console.log(`Checking for tag: "${tag}"`);
    await expect(actualTags).toContain(tag);
  }

  console.log("✅ All expected tags verified successfully!");
}
}
module.exports = { ProjectPage };









