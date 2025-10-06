const { expect } = require('chai'); 

class LoginPage {
constructor(page) {
    this.page = page;
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.loginButton = 'button[type="submit"]';
    this.projectsText = '.text-lg.font-semibold';
  }
// open the login page
  async launchDemoApp() {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

 // Example: check URL or some dashboard element
  async loginToApplication(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

//upon successfull login check projectText
async successfullLogin(){
  const projectPageText = await this.page.textContent(this.projectsText);
   expect(projectPageText).to.include('Projects');

}


}
module.exports = { LoginPage };