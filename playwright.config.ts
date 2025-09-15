import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  retries: 1, // 🔹 tenta 1x de novo se falhar (bom p/ evitar falso negativo)
  reporter: [['list'], ['allure-playwright']],
  use: {
    baseURL: 'https://magento.softwaretestingboard.com', // 🔹 alternativa mais estável que o demo da Magebit
    headless: false, // 🔹 assim você vê o teste rodando sempre
    viewport: { width: 1366, height: 768 },
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  workers: 1, // 🔹 garante que rode em ordem (um por vez)
  fullyParallel: false, // 🔹 evita rodar em paralelo
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});