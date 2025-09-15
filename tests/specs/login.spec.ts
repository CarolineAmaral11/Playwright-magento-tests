import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { existingUser } from '../pages/testData';

test('Login com usuário válido', async ({ page }) => {
  const lp = new LoginPage(page);
  const user = existingUser();

  await lp.open();
  await lp.login(user.email, user.password);
  await lp.expectLoggedIn();
});