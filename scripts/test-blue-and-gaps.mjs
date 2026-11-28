import puppeteer from 'puppeteer-core';
import mongoose from 'mongoose';
import fs from 'fs';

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

  // 1. Blue Sapphire 3.20 ct (Dual Market: Wholesale + Retail Asking Price)
  console.log('Submitting Blue Sapphire 3.20 ct...');
  const blueRes = await page.evaluate(async () => {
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
    return await r.json();
  });

  const blueId = blueRes.evaluationId;
  console.log('Blue 3.20 ct ID:', blueId);
  await page.goto(`http://localhost:3000/evaluations/${blueId}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshots/user_results_retail_asking.png', fullPage: false });
  console.log('Saved screenshot: screenshots/user_results_retail_asking.png');

  // Download PDF
  const pdfData = await page.evaluate(async (id) => {
    const r = await fetch(`/api/evaluations/${id}/report`);
    if (!r.ok) return { ok: false, status: r.status };
    const buf = await r.arrayBuffer();
    return { ok: true, bytes: Array.from(new Uint8Array(buf)) };
  }, blueId);

  if (pdfData.ok && pdfData.bytes) {
    fs.writeFileSync('sample-reports/retail-asking-price-evaluation.pdf', Buffer.from(pdfData.bytes));
    console.log('Saved PDF report: sample-reports/retail-asking-price-evaluation.pdf, size:', pdfData.bytes.length, 'bytes');
  }

  // 2. Small Blue Sapphire 1.80 ct (< 2.55 ct) -> Evidence Gap Check
  console.log('Submitting small Blue Sapphire 1.80 ct...');
  const smallBlueRes = await page.evaluate(async () => {
    const r = await fetch('/api/evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        variety: 'Blue Sapphire',
        caratWeight: 1.80,
        color: { hue: 'Royal Blue', tone: '6', saturation: 'Vivid', distribution: 'Even', zoning: 'None' },
        clarity: { nakedEye: 'Clean', loupe10x: 'Very Slight', inclusionType: 'Silk needles', severity: 'Minor' },
        cut: { length: 6.8, width: 5.2, depth: 3.5, symmetry: 'Good', polish: 'Good', windowing: 'None', extinction: 'None', bulging: 'None' },
        treatment: { status: 'Heated', type: 'Traditional Heat' },
        origin: { value: 'Sri Lanka', reliability: 'High' },
        informationReliability: { measurements: 'Measured', treatment: 'Laboratory Verified', origin: 'Laboratory Verified' },
      }),
    });
    return await r.json();
  });

  const smallBlueId = smallBlueRes.evaluationId;
  console.log('Small Blue ID:', smallBlueId);
  await page.goto(`http://localhost:3000/evaluations/${smallBlueId}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshots/user_results_evidence_gap.png', fullPage: false });
  console.log('Saved screenshot: screenshots/user_results_evidence_gap.png');

  // 3. Padparadscha (0 records in retail dataset -> Evidence Gap)
  console.log('Submitting Padparadscha 2.00 ct...');
  const padRes = await page.evaluate(async () => {
    const r = await fetch('/api/evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        variety: 'Padparadscha',
        caratWeight: 2.00,
        color: { hue: 'Pinkish Orange', tone: '5', saturation: 'Medium', distribution: 'Even', zoning: 'None' },
        clarity: { nakedEye: 'Clean', loupe10x: 'Very Slight', inclusionType: 'Silk needles', severity: 'Minor' },
        cut: { length: 7.2, width: 5.6, depth: 3.8, symmetry: 'Good', polish: 'Good', windowing: 'None', extinction: 'None', bulging: 'None' },
        treatment: { status: 'Untreated', type: 'None' },
        origin: { value: 'Sri Lanka', reliability: 'High' },
        informationReliability: { measurements: 'Measured', treatment: 'Laboratory Verified', origin: 'Laboratory Verified' },
      }),
    });
    return await r.json();
  });

  const padId = padRes.evaluationId;
  console.log('Padparadscha ID:', padId);
  await page.goto(`http://localhost:3000/evaluations/${padId}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshots/user_results_padparadscha_gap.png', fullPage: false });
  console.log('Saved screenshot: screenshots/user_results_padparadscha_gap.png');

  await browser.close();
}

main().catch(console.error);
