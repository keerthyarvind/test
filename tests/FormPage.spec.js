import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage.js';
import { FormPage } from '../pages/FormPage.js';
import { readJsonData } from '../helpers/testDataHelper.js';

const formData = readJsonData('./test-data/formData.json');

test.describe('SmartERP Form Submission', () => {

  test('Submit valid customer form', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('admin', 'admin123');

    await expect(page).not.toHaveURL(/login\.html/);

    const formPage = new FormPage(page);

    await formPage.goto();
    await formPage.clickAddCustomer();
    await formPage.fillForm(formData);
    await formPage.submitForm();

    console.log('Customer form submitted successfully');
  });

});