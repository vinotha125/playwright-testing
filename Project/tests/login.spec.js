import { test, expect } from "@playwright/test";

test("Login & Logout on Demoblaze", async ({ page }) => {

  // FIX 1: Prevent goto() timeout
  await page.goto("https://www.demoblaze.com/", {
    waitUntil: "domcontentloaded",
  });

  // Open login modal
  await page.click("#login2");

  // Fill credentials
  await page.fill("#loginusername", "vinotha123");
  await page.fill("#loginpassword", "Vinotha@123");

  // FIX 2: Demoblaze always triggers an alert on login → must accept it
  page.once("dialog", dialog => dialog.accept());

  // Submit login
  await page.getByRole("button", { name: "Log in" }).click();

  // Wait for logout button
  const logoutLink = page.getByRole("link", { name: "Log out" });
  await expect(logoutLink).toBeVisible({ timeout: 100000 });

  // Logout
  await logoutLink.click();

  await page.waitForTimeout(1000);
});
