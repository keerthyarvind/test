import BasePage from './BasePage.js';

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.username = page.getByRole('textbox', {
      name: 'Username'
    });

    this.password = page.getByRole('textbox', {
      name: 'Password'
    });

    this.loginButton = page.getByRole('button', {
      name: 'Login'
    });
  }

  async navigate() {
    await this.page.goto(
      'https://smarterp-wgaw.onrender.com/login.html'
    );
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;