const { Before, After, Status } = require("@cucumber/cucumber");
const { chromium } = require("playwright");

let browser, context;

Before(async function () {
  browser = await chromium.launch({ headless: true});
  context = await browser.newContext();
  this.page = await context.newPage(); // attach to World
  
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, "image/png");
  }
  await browser.close();
});