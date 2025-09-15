import { Page, expect } from '@playwright/test';

export class SignUpPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/customer/account/create/', { waitUntil: 'domcontentloaded' });
    await this.page.locator('#firstname').waitFor();
  }

  async fill(first: string, last: string, email: string, pwd: string) {
    await this.page.locator('#firstname').fill(first);
    await this.page.locator('#lastname').fill(last);
    await this.page.locator('#email_address').fill(email);
    await this.page.locator('#password').fill(pwd);
    await this.page.locator('#password-confirmation').fill(pwd);
  }

  async submit() {
    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.page.getByRole('button', { name: /Create an Account/i }).click(),
    ]);
  }

  async expectSuccess() {

    const urlOk = this.page.waitForURL(/customer\/account/i, { timeout: 15000 }).catch(() => null);
    const titleOk = this.page.getByRole('heading', { name: /My Account|Account Information/i })
                             .waitFor({ timeout: 15000 }).catch(() => null);
    await Promise.race([urlOk, titleOk]);

   
    const err = this.page.locator('.message-error, .mage-error');
    if (await err.first().isVisible()) {
      throw new Error((await err.first().innerText()).trim());
    }

    await expect(this.page.url()).toMatch(/customer\/account/);
  }
}