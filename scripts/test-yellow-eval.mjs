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

  const res = await page.evaluate(async () => {
    const r = await fetch('/api/evaluations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        variety: 'Yellow Sapphire',
        caratWeight: 3.50,
        color: { hue: 'Yellow', tone: '5', saturation: 'Vivid', distribution: 'Even', zoning: 'None' },
        clarity: { nakedEye: 'Clean', loupe10x: 'Very Slight', inclusionType: 'Silk needles', severity: 'Minor' },
        cut: { length: 8.5, width: 6.8, depth: 4.5, symmetry: 'Good', polish: 'Good', windowing: 'None', extinction: 'None', bulging: 'None' },
        treatment: { status: 'Untreated', type: 'None' },
        origin: { value: 'Sri Lanka', reliability: 'High' },
        informationReliability: { measurements: 'Measured', treatment: 'Laboratory Verified', origin: 'Laboratory Verified' },
      }),
    });
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch (e) { data = text; }
    return { status: r.status, data };
  });

  console.log('Yellow API Response status:', res.status);
  console.log('Yellow API Response body:', JSON.stringify(res.data, null, 2));

  const evaluationId = res.data?.evaluationId || res.data?.evaluation?._id || res.data?.data?._id;
  if (!evaluationId) {
    console.error('Failed to get evaluationId');
    await browser.close();
    return;
  }

  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const ev = await mongoose.connection.db.collection('evaluations').findOne({ _id: new mongoose.Types.ObjectId(evaluationId) });
  console.log('Yellow Estimate State:', ev?.priceSuggestion?.activeEstimateState);
  console.log('Yellow Retail Price:', ev?.priceSuggestion?.priceLkr, 'LKR');
  console.log('Yellow Price Per Carat:', ev?.priceSuggestion?.pricePerCaratLkr, 'LKR');
  console.log('Yellow Basis Explanation:', ev?.priceSuggestion?.basisExplanation);

  // Navigate to results page and take a screenshot!
  await page.goto(`http://localhost:3000/evaluations/${evaluationId}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshots/user_results_retail_asking.png', fullPage: false });
  console.log('Saved screenshot: screenshots/user_results_retail_asking.png');

  // Also download the PDF report!
  const pdfData = await page.evaluate(async (id) => {
    const r = await fetch(`/api/evaluations/${id}/report`);
    if (!r.ok) return { ok: false, status: r.status };
    const buf = await r.arrayBuffer();
    return { ok: true, bytes: Array.from(new Uint8Array(buf)) };
  }, evaluationId);

  if (pdfData.ok && pdfData.bytes) {
    fs.writeFileSync('sample-reports/retail-asking-price-evaluation.pdf', Buffer.from(pdfData.bytes));
    console.log('Saved PDF report: sample-reports/retail-asking-price-evaluation.pdf, size:', pdfData.bytes.length, 'bytes');
  }

  await mongoose.disconnect();
  await browser.close();
}

main().catch(console.error);
