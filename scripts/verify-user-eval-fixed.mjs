import puppeteer from 'puppeteer-core';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--window-size=1400,900'],
    defaultViewport: { width: 1400, height: 900 },
  });

  const page = await browser.newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle0' });
  await page.type('input[type="email"]', 'cags_admin@open4cs.test');
  await page.type('input[type="password"]', 'AdminPass123!');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle0' }),
    page.click('button[type="submit"]'),
  ]);

  // Navigate directly to the user's evaluation 6b0aa87997c506b28ad0a76f
  console.log('Navigating to user evaluation 6b0aa87997c506b28ad0a76f...');
  await page.goto('http://localhost:3000/evaluations/6b0aa87997c506b28ad0a76f', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));

  // Click the "Market Evidence" tab
  const tabs = await page.$$('button');
  for (const t of tabs) {
    const text = await page.evaluate(el => el.textContent, t);
    if (text && text.includes('Market Evidence')) {
      console.log('Clicking Market Evidence tab...');
      await t.click();
      await new Promise(r => setTimeout(r, 1500));
      break;
    }
  }

  await page.screenshot({ path: 'screenshots/user_evaluation_fixed.png', fullPage: false });
  console.log('Saved screenshot: screenshots/user_evaluation_fixed.png');

  await browser.close();
}

main().catch(console.error);
