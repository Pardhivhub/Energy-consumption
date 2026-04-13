const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));

  console.log("Navigating to localhost:5173...");
  await page.goto('http://localhost:5173');
  
  console.log("Waiting and clicking Live Edge tab...");
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const iotTab = tabs.find(b => b.textContent.includes('Live Edge Telemetry'));
    if (iotTab) iotTab.click();
  });
  
  console.log("Waiting and clicking Connect Edge Stream...");
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const connectBtn = btns.find(b => b.textContent.includes('Connect Edge Stream'));
    if (connectBtn) connectBtn.click();
  });

  console.log("Waiting for network requests...");
  await page.waitForTimeout(4000);
  
  await browser.close();
})();
