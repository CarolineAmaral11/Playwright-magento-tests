import { test, expect } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  // bloqueia interstitial/ads chatos
  await context.route('**/*google_vignette*', r => r.abort());
  await context.route('**/*doubleclick.net/**', r => r.abort());
  await context.route('**/*/ads?*', r => r.abort());
  await context.route('**/*/ad?*', r => r.abort());
});

test('Smoke: adicionar Radiant Tee (S, Purple) e abrir carrinho', async ({ page }) => {
  // abre direto o PDP
  await page.goto('/radiant-tee.html', { waitUntil: 'domcontentloaded' });

  // seleciona tamanho S
  await page.locator('.swatch-attribute.size  .swatch-option[option-label="S"]').click();

  // seleciona cor Purple
  await page.locator('.swatch-attribute.color .swatch-option[option-label="Purple"]').click();

  // define quantidade para 2
  const qty = page.locator('input#qty, input[name="qty"], input.input-text.qty').first();
  if (await qty.isVisible()) {
    await qty.click();
    await qty.press('Control+A');
    await qty.type('2');
  }

  // adiciona ao carrinho
  await page.locator('button#product-addtocart-button, button.tocart').first().click();

  // abre mini-cart e vai para o carrinho
  await page.locator('a.action.showcart, a.showcart').click();
  await page.getByRole('link', { name: /View(.*)Cart/i }).click();

  // valida se está na página do carrinho e tem o item
  await expect(page).toHaveURL(/checkout\/cart/);
  await expect(page.getByText(/Shopping Cart/i)).toBeVisible();
  await expect(page.getByText(/Radiant Tee/i)).toBeVisible();
  await expect(page.getByText(/Qty 2/i)).toBeVisible();
});