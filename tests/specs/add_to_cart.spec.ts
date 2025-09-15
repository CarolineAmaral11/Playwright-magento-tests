import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';


test.beforeEach(async ({ context }) => {
  await context.route('**/*google_vignette*', r => r.abort());
  await context.route('**/*doubleclick.net/**', r => r.abort());
  await context.route('**/*/ads?*', r => r.abort());
  await context.route('**/*/ad?*', r => r.abort());
});

test('Adicionar Radiant Tee (S, Purple, qty=2) e abrir carrinho', async ({ page }) => {
  const p = new ProductPage(page);

  await p.openProductDirect();
  await p.selectSize('S');
  await p.selectColor('Purple');
  await p.setQuantity(2);
  await p.addToCart();
  await p.openCartFromMiniCart();

  
  await expect(page).toHaveURL(/checkout\/cart/);
  await expect(page.getByText(/Shopping Cart/i)).toBeVisible();
  await expect(page.getByText(/Radiant Tee/i)).toBeVisible();

 
  const qtyInput = page.locator('input.input-text.qty').first();
  await expect(qtyInput).toHaveValue('2');
});