const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://elenastepuro.github.io/test_env/index.html');
  await page.waitForLoadState('networkidle');
  
  // Get all links
  const links = await page.locator('a').all();
  console.log('Links found:', links.length);
  
  for (let link of links) {
    const text = await link.textContent();
    console.log('Link text:', text);
  }
  
  // Check for Submit button
  const submit = await page.locator('#Submit');
  const isVisible = await submit.isVisible().catch(() => false);
  console.log('Submit button visible:', isVisible);
  
  await browser.close();
})();
