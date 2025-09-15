
import { Page, expect, Locator } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/customer/account/login/', { waitUntil: 'domcontentloaded' });

    
    const closers: Locator[] = [
      this.page.getByRole('button', { name: /accept|agree|allow|ok/i }),
      this.page.locator('[aria-label="Close"], .action-close, .btn-close')
    ];
    for (const c of closers) {
      try { if (await c.isVisible()) await c.click({ timeout: 500 }); } catch {}
    }

    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
    
    await this.page.locator('#email').first().waitFor({ state: 'visible', timeout: 15000 });
    await this.page.locator('#pass').first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async login(email: string, password: string) {
    const emailInput = this.page.locator('#email').first();
    const passInput  = this.page.locator('#pass').first();
    const signInBtn  = this.page.getByRole('button', { name: /sign in/i }).or(this.page.locator('button.action.login')).first();

    await emailInput.scrollIntoViewIfNeeded();
    await passInput.scrollIntoViewIfNeeded();

    await emailInput.fill(''); await emailInput.type(email, { delay: 25 });
    await passInput.fill('');  await passInput.type(password, { delay: 25 });

    const error = this.page.locator('.message-error, .messages [role="alert"]').first();

    await Promise.race([
      (async () => { await signInBtn.click({ timeout: 15000 }); })(),
      error.waitFor({ state: 'visible', timeout: 12000 }).catch(() => {})
    ]);

    
    await Promise.race([
      this.page.waitForURL(/customer\/account/i, { timeout: 30000 }),
      error.waitFor({ state: 'visible', timeout: 12000 }).catch(() => {})
    ]);

    if (await error.isVisible()) {
      throw new Error('Login falhou: ' + (await error.innerText()).trim());
    }
  }

  async expectLoggedIn() {
    await expect(this.page.url()).toMatch(/customer\/account/);
  }
}