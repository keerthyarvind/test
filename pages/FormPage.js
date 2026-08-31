import { expect } from '@playwright/test';

export class FormPage {
  constructor(page) {
    this.page = page;

    this.addCustomerButton = page.getByRole('button', {
      name: /add customer/i
    });

    // Customer Details section
    this.customerDetails = page
      .getByRole('heading', { name: 'Customer Details' })
      .locator('..');

    // Textboxes inside Customer Details
    this.firstName = this.customerDetails.getByRole('textbox').nth(0);
    this.lastName = this.customerDetails.getByRole('textbox').nth(1);
    this.email = this.customerDetails.getByRole('textbox').nth(2);
    this.phone = this.customerDetails.getByRole('textbox').nth(3);

    // Comboboxes inside Customer Details
    this.city = this.customerDetails.getByRole('combobox').nth(0);
    this.status = this.customerDetails.getByRole('combobox').nth(1);

    this.premium = page.getByRole('radio', { name: 'Premium' });
    this.gold = page.getByRole('radio', { name: 'Gold' });
    this.silver = page.getByRole('radio', { name: 'Silver' });

    this.saveButton = page.getByRole('button', {
      name: /^Save$/i
    });
  }

  async goto() {
    await this.page.goto(
      'https://smarterp-wgaw.onrender.com/customers.html',
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.addCustomerButton).toBeVisible();
  }

  async clickAddCustomer() {
    await this.addCustomerButton.click();

    await expect(
      this.page.getByRole('heading', { name: 'Customer Details' })
    ).toBeVisible();
  }

  async fillForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.phone.fill(data.phone);

    await this.city.selectOption({ label: data.city });
    await this.status.selectOption({ label: data.status });

    if (data.customerType === 'Premium') {
      await this.premium.check();
    } else if (data.customerType === 'Gold') {
      await this.gold.check();
    } else if (data.customerType === 'Silver') {
      await this.silver.check();
    }
  }

  async submitForm() {
    await this.saveButton.click();
  }
}