import { test, expect } from '@playwright/test';

test.use({
  permissions: ['camera'],
  launchOptions: {
    args: [
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream'
    ]
  }
});

test('Locator Example - Start Camera Button', async ({ page }) => {

  await page.goto('https://test.d1p7udkpom0esk.amplifyapp.com/', { waitUntil: 'domcontentloaded' });

  // Click start camera
  await page.getByRole('button', { name: 'Start Camera' }).click();
  console.log("Start Camera clicked");

  // Wait for video stream to load
  const video = page.locator('video');
  await expect(video).toBeVisible({ timeout: 20000 });

  // Wait for capture button
  const captureBtn = page.getByRole('button', { name: 'Capture Photo' });
  await expect(captureBtn).toBeVisible({ timeout: 20000 });

  await captureBtn.click();
  console.log("Photo captured");

  await page.waitForTimeout(3000);
});

