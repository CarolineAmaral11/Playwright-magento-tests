import { test } from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

test('Cadastro de Usuário', async ({ page, context }) => {
  
  await context.route('**/*google_vignette*', r => r.abort());

  const signup = new SignUpPage(page);
  const email = `caroline.qa+${Date.now()}@gmail.com`;

  await signup.open();
  await signup.fill('Caroline', 'Carol', email, 'SenhaForet123');
  await signup.submit();
  await signup.expectSuccess();
});