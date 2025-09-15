import { test } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Finalização de Compra (Checkout)', async ({ page }) => {
  const checkout = new CheckoutPage(page);

  await checkout.fillShippingAddress();
  await checkout.reviewAndPlaceOrder();
});