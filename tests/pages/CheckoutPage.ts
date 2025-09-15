import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillShippingAddress() {
   
    await this.page.waitForSelector('input[name="firstname"]', { state: 'visible', timeout: 10000 });

    await this.page.fill('input[name="firstname"]', 'Carol');
    await this.page.fill('input[name="lastname"]', 'QA');
    await this.page.fill('input[name="street[0]"]', 'Rua Teste 123');
    await this.page.fill('input[name="city"]', 'São Paulo');
    await this.page.selectOption('select[name="region_id"]', { label: 'São Paulo' });
    await this.page.fill('input[name="postcode"]', '01000-000');
    await this.page.fill('input[name="telephone"]', '11999999999');

    
    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.page.getByRole('button', { name: /Next|Continue/i }).click()
    ]);
  }

  async reviewAndPlaceOrder() {
    
    await this.page.waitForSelector('button.action.primary.checkout', { state: 'visible', timeout: 15000 });

    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.page.click('button.action.primary.checkout')
    ]);

    await expect(this.page.getByText(/Thank you for your purchase/i)).toBeVisible({ timeout: 15000 });
  }
}
