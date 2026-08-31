import { test, expect } from '../fixtures/loginfixture.js';

test.describe('SmartERP Login Test', () => {

  test('Verify successful login with Admin creds', async ({ loginPage }) => {

    await loginPage.navigate();

    await loginPage.login(
      process.env.LOGIN_USERNAME,
      process.env.LOGIN_PASSWORD
    );

    await loginPage.getTitle();

    console.log(
      'Logged into application successfully using Admin Credentials'
    );
  });

});