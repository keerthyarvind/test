import BasePage from './BasePage.js';

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Keep your existing locators here
  }

  async navigate() {
    await this.page.goto('https://smarterp-wgaw.onrender.com/');
  }

  async login(username, password) {
    // Keep your existing locators/methods here
  }
}

export default LoginPage;