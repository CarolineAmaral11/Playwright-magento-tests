import { Page, expect } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  
  async openProductDirect() {
    await this.page.goto('/radiant-tee.html', { waitUntil: 'domcontentloaded' });

    
    if (this.page.url().includes('google_vignette')) {
      await this.page.goBack();
      await this.page.waitForLoadState('domcontentloaded');
    }

    
    await this.page.waitForSelector('button#product-addtocart-button, button.tocart', { timeout: 15000 });
  }

 
  async selectSize(size: string) {
    const sizeOption = this.page.locator(
      `.swatch-attribute.size .swatch-option[option-label="${size}"]`
    ).first();

    await sizeOption.waitFor({ state: 'visible', timeout: 7000 });
    await sizeOption.click();
    await expect(sizeOption).toHaveClass(/selected/);
  }

 
  async selectColor(color: string) {
    const colorOption = this.page.locator(
      `.swatch-attribute.color .swatch-option[option-label="${color}"]`
    ).first();

    await colorOption.waitFor({ state: 'visible', timeout: 7000 });
    await colorOption.click();
    await expect(colorOption).toHaveClass(/selected/);
  }

 
  async setQuantity(qty: number) {
    const qtyInput = this.page.locator('input#qty, input[name="qty"], input.input-text.qty').first();
    await qtyInput.waitFor({ state: 'visible', timeout: 7000 });
    await qtyInput.click();
    await qtyInput.press('Control+A');
    await qtyInput.type(String(qty));
  }

 
  async addToCart() {
    const addBtn = this.page.locator('button#product-addtocart-button, button.tocart').first();
    await expect(addBtn).toBeVisible({ timeout: 10000 });
    await expect(addBtn).toBeEnabled({ timeout: 10000 });

    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      addBtn.click()
    ]);

    await this.page
      .locator('.message-success, [data-ui-id="message-success"]')
      .first()
      .waitFor({ state: 'visible', timeout: 10000 })
      .catch(() => {});
  }

  
 async openCartFromMiniCart() {
  
  await this.page.waitForSelector('.showcart .counter', { state: 'visible', timeout: 10000 });
  await this.page.waitForFunction(() => {
    const el = document.querySelector('.showcart .counter');
    return el && parseInt(el.textContent || '0') > 0;
  });

  await this.page.locator('.action.showcart').click();

 
  await this.page.locator('#mini-cart').waitFor({ state: 'visible', timeout: 15000 });
  await expect(this.page.getByText(/Shopping Cart /i)).toBeVisible();
}
 
}