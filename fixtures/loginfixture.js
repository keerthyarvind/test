import { test as base, expect } from '@playwright/test';
import dotenv from 'dotenv';
import LoginPage from '../Pages/loginPage.js';

dotenv.config({ path: './env/.env' });

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  }
});

export { expect };