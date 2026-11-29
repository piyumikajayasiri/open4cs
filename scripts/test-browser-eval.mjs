import puppeteer from 'puppeteer-core';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle0' });
  await page.type('input[type="email"]', 'cags_admin@open4cs.test');
  await page.type('input[type="password"]', 'AdminPass123!');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle0' }),
    page.click('button[type="submit"]'),
  ]);
  console.log('Logged in URL:', page.url());

  const res = await page.evaluate(async () => {
    const r = await fetch('/api/evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        variety: 'Blue Sapphire',
        caratWeight: 3.20,
        color: { hue: 'Royal Blue', tone: '6', saturation: 'Vivid', distribution: 'Even', zoning: 'None' },
        clarity: { nakedEye: 'Clean', loupe10x: 'Very Slight', inclusionType: 'Silk needles', severity: 'Minor' },
        cut: { length: 8.5, width: 6.8, depth: 4.5, symmetry: 'Good', polish: 'Good', windowing: 'None', extinction: 'None', bulging: 'None' },
        treatment: { status: 'Heated', type: 'Traditional Heat' },
        origin: { value: 'Sri Lanka', reliability: 'High' },
        informationReliability: { measurements: 'Measured', treatment: 'Laboratory Verified', origin: 'Laboratory Verified' },
      }),
    });
    return { status: r.status, text: await r.text() };
  });

  console.log('Result status:', res.status);
  console.log('Result text:', res.text.slice(0, 500));
  await browser.close();
}

main().catch(console.error);
