import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://elenastepuro.github.io/test_env/index.html');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Healenium Test/);
});

test('change link text', async ({ page }) => {
  await page.goto('https://elenastepuro.github.io/test_env/index.html');
  
  // Wait for page to load
  await page.waitForLoadState('networkidle');

  // Expects page to have a link - use flexible regex to match text variations
  await expect(page.getByRole('link', { name: /Change/ })).toBeVisible();
  
  // Get the link element to reference it after text changes
  const link = page.getByRole('link', { name: /Change/ });
  const initialText = await link.textContent();

  // Click the submit button to trigger link text change
  await page.locator("#Submit").click();
  
  // Wait for dynamic update after click
  await page.waitForTimeout(500);
  
  // Verify the link still exists with the same element but different text
  const updatedText = await page.locator('a').first().textContent();
  expect(updatedText).not.toBe(initialText);
  
  // Verify the link is still visible
  await expect(page.locator('a').first()).toBeVisible();  

});
