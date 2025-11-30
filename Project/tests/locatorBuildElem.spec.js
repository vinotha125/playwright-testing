const { test, expect } = require('@playwright/test');

test('Locator Built-in Elements', async ({ page }) => {

  // Disable timeouts temporarily to debug slow websites
  test.setTimeout(60000);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
    waitUntil: 'networkidle'
  });

  console.log("Page loaded.");

  // ⏳ Wait for the username field to appear
  await page.waitForSelector('input[placeholder="Username"]', { timeout: 20000 });

  // LOGO
  const logo = page.getByAltText('company-branding');
  await expect(logo).toBeVisible();
  console.log("Logo is visible ✔");

  // LOGIN
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: /login/i }).click();

  // Let dashboard load
  await page.waitForLoadState('networkidle');

  // USER NAME
  const nameLocator = page.locator('//p[@class="oxd-userdropdown-name"]');
  await expect(nameLocator).toBeVisible();

  const name = await nameLocator.textContent();
  console.log("Logged in ✔ Username:", name);

});
