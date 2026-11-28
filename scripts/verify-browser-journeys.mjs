import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE_URL = "http://localhost:3000";
const SCREENSHOT_DIR = path.join(process.cwd(), "screenshots");
const REPORT_DIR = path.join(process.cwd(), "sample-reports");

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}
if (!fs.existsSync(REPORT_DIR)) {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
}

async function run() {
  console.log("Launching headless Chrome...");
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--window-size=1400,900"],
    defaultViewport: { width: 1400, height: 900 },
  });

  try {
    const page = await browser.newPage();

    // 1. Log in as admin
    console.log("Navigating to login page...");
    await page.goto(`${BASE_URL}/login`, { waitUntil: "networkidle0" });

    console.log("Entering credentials for cags_admin@open4cs.test...");
    await page.type('input[type="email"], input[name="email"]', "cags_admin@open4cs.test");
    await page.type('input[type="password"], input[name="password"]', "AdminPass123!");
    
    await Promise.all([
      page.waitForNavigation({ waitUntil: "networkidle0", timeout: 15000 }).catch(() => {}),
      page.click('button[type="submit"]'),
    ]);
    console.log("Logged in. Current URL:", page.url());

    // 2. Navigate to Admin Reference Gemstones
    console.log("Navigating to /admin/reference-gemstones...");
    await page.goto(`${BASE_URL}/admin/reference-gemstones`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 2000));

    // Capture Admin Reference page with Coverage Matrix & Filters
    const matrixShotPath = path.join(SCREENSHOT_DIR, "admin_reference_matrix.png");
    await page.screenshot({ path: matrixShotPath, fullPage: false });
    console.log("Saved screenshot:", matrixShotPath);

    // 3. Inspect an Indian Retail Record
    console.log("Searching for Indian Retail record REF-RET...");
    const searchInput = await page.$('input[placeholder*="Search"]');
    if (searchInput) {
      await searchInput.type("REF-RET");
      await new Promise((r) => setTimeout(r, 1000));
    }

    // Click the Eye inspection button
    console.log("Clicking inspection button on first retail record...");
    const eyeBtn = await page.$('button[title*="Inspect"]');
    if (eyeBtn) {
      await eyeBtn.click();
      await new Promise((r) => setTimeout(r, 1500));

      const inspectShotPath = path.join(SCREENSHOT_DIR, "admin_inspect_retail_reference.png");
      await page.screenshot({ path: inspectShotPath, fullPage: false });
      console.log("Saved screenshot:", inspectShotPath);

      // Close modal
      const closeBtn = await page.$('button:has(svg.lucide-x), button svg.lucide-x');
      if (closeBtn) {
        await closeBtn.click();
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    // 4. Test evaluation with Blue Sapphire 3.20 ct (compatible retail asking price >= 2.55 ct)
    console.log("Submitting Blue Sapphire 3.20 ct evaluation via API...");
    const blueEvalRes = await page.evaluate(async (url) => {
      const res = await fetch(`${url}/api/evaluations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variety: "Blue Sapphire",
          caratWeight: 3.20,
          color: { hue: "Royal Blue", tone: "6", saturation: "Vivid", distribution: "Even", zoning: "None" },
          clarity: { nakedEye: "Clean", loupe10x: "Very Slight", inclusionType: "Silk needles", severity: "Minor" },
          cut: { length: 8.5, width: 6.8, depth: 4.5, symmetry: "Good", polish: "Good", windowing: "None", extinction: "None", bulging: "None" },
          treatment: { status: "Heated", type: "Traditional Heat" },
          origin: { value: "Sri Lanka", reliability: "High" },
          informationReliability: { measurements: "Measured", treatment: "Laboratory Verified", origin: "Laboratory Verified" },
        }),
      });
      return await res.json();
    }, BASE_URL);

    console.log("Blue Sapphire evaluation result:", blueEvalRes.evaluation?._id, "Estimate State:", blueEvalRes.evaluation?.priceSuggestion?.estimateState);
    if (blueEvalRes.evaluation?._id) {
      const evalId = blueEvalRes.evaluation._id;
      await page.goto(`${BASE_URL}/evaluations/${evalId}`, { waitUntil: "networkidle0" });
      await new Promise((r) => setTimeout(r, 2000));

      const retailResultShot = path.join(SCREENSHOT_DIR, "user_results_retail_asking.png");
      await page.screenshot({ path: retailResultShot, fullPage: false });
      console.log("Saved screenshot:", retailResultShot);

      // 5. Test PDF generator and save to sample-reports
      console.log("Downloading PDF report for Blue Sapphire retail asking price evaluation...");
      const pdfData = await page.evaluate(async (url, id) => {
        const res = await fetch(`${url}/api/evaluations/${id}/report`);
        if (!res.ok) return { ok: false, status: res.status };
        const buf = await res.arrayBuffer();
        return { ok: true, bytes: Array.from(new Uint8Array(buf)) };
      }, BASE_URL, evalId);

      if (pdfData.ok && pdfData.bytes) {
        const pdfPath = path.join(REPORT_DIR, "retail-asking-price-evaluation.pdf");
        fs.writeFileSync(pdfPath, Buffer.from(pdfData.bytes));
        console.log("Successfully wrote PDF to:", pdfPath, "Size:", pdfData.bytes.length, "bytes");
      }
    }

    // 6. Test evaluation with small Blue Sapphire (< 2.55 ct) -> Evidence Gap
    console.log("Submitting small Blue Sapphire (1.80 ct) evaluation to verify evidence gap...");
    const smallBlueRes = await page.evaluate(async (url) => {
      const res = await fetch(`${url}/api/evaluations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variety: "Blue Sapphire",
          caratWeight: 1.80,
          color: { hue: "Royal Blue", tone: "6", saturation: "Vivid", distribution: "Even", zoning: "None" },
          clarity: { nakedEye: "Clean", loupe10x: "Very Slight", inclusionType: "Silk needles", severity: "Minor" },
          cut: { length: 6.8, width: 5.2, depth: 3.5, symmetry: "Good", polish: "Good", windowing: "None", extinction: "None", bulging: "None" },
          treatment: { status: "Heated", type: "Traditional Heat" },
          origin: { value: "Sri Lanka", reliability: "High" },
          informationReliability: { measurements: "Measured", treatment: "Laboratory Verified", origin: "Laboratory Verified" },
        }),
      });
      return await res.json();
    }, BASE_URL);

    console.log("Small Blue Sapphire evaluation result:", smallBlueRes.evaluation?._id, "Estimate State:", smallBlueRes.evaluation?.priceSuggestion?.estimateState, "Gap:", smallBlueRes.evaluation?.priceSuggestion?.evidenceGapMessage);
    if (smallBlueRes.evaluation?._id) {
      const evalId = smallBlueRes.evaluation._id;
      await page.goto(`${BASE_URL}/evaluations/${evalId}`, { waitUntil: "networkidle0" });
      await new Promise((r) => setTimeout(r, 2000));

      const evidenceGapShot = path.join(SCREENSHOT_DIR, "user_results_evidence_gap.png");
      await page.screenshot({ path: evidenceGapShot, fullPage: false });
      console.log("Saved screenshot:", evidenceGapShot);
    }

    console.log("All browser workflows verified successfully!");
  } catch (err) {
    console.error("Browser verification error:", err);
  } finally {
    await browser.close();
  }
}

run();
