import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { normalizeTreatment, parseGemstock, productLinks } from "./gemstock-parser.mjs";
const target = 100;
await mkdir(".next/gemstock-facts", { recursive: true });
await mkdir("data/references", { recursive: true });
const records = [], seen = new Set(), reasons = {}, pages = [], failures = [];
const sourceUrl = "https://gemstock.org/collection/gems/sri-lanka/";
const retrievedAt = new Date().toISOString();
let requests = 0;
async function fetchPage(url) {
  const parsed = new URL(url);
  if (parsed.origin !== "https://gemstock.org" || !/^\/(product\/|collection\/gems\/sri-lanka\/)/.test(parsed.pathname)) throw new Error("Unexpected source path");
  const key = createHash("sha256").update(url).digest("hex");
  const cache = `.next/gemstock-facts/${key}.json`;
  try {
    const cached = JSON.parse(await readFile(cache, "utf8"));
    const captured = cached.record?.retrievedAt || cached.retrievedAt || (await stat(cache)).mtime.toISOString();
    if (Date.now() - Date.parse(captured) < 24 * 60 * 60 * 1000) {
      if (cached.record) cached.record.treatment = normalizeTreatment(cached.record.sourceTreatment);
      return cached;
    }
  } catch { /* Missing or expired cache. */ }
  await new Promise((resolve) => setTimeout(resolve, 800));
  const response = await fetch(url, { headers: { "User-Agent": "Open4Cs-AcademicReference/1.0 (public gemstone facts; no images)", "Accept-Language": "en" }, signal: AbortSignal.timeout(25000) });
  requests++;
  if ([401, 403, 429].includes(response.status)) throw new Error(`ACCESS_STOP_${response.status}`);
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (new URL(response.url).origin !== parsed.origin || /captcha|verify you are human/i.test(html)) throw new Error("ACCESS_STOP_CHALLENGE");
  const result = parsed.pathname.startsWith("/product/") ? parseGemstock(html, response.url, new Date().toISOString()) : { links: productLinks(html), retrievedAt: new Date().toISOString() };
  await writeFile(cache, JSON.stringify(result));
  return result;
}
let fatal = null;
try {
  for (let page = 1; page <= 15 && records.length < target; page++) {
    const url = page === 1 ? sourceUrl : `${sourceUrl}?page=${page}`;
    const collection = await fetchPage(url); pages.push(url);
    if (!collection.links?.length) break;
    let newLinks = 0;
    for (const url of collection.links) {
      if (seen.has(url)) continue; seen.add(url); newLinks++;
      try {
        const result = await fetchPage(url);
        if (result.record && !records.some((record) => record.recordId === result.record.recordId)) records.push(result.record);
        else if (result.rejected) reasons[result.rejected] = (reasons[result.rejected] || 0) + 1;
      } catch (error) { if (error.message.startsWith("ACCESS_STOP")) throw error; failures.push({ url, error: error.message }); }
      if (records.length >= target) break;
      if (seen.size % 15 === 0) console.log(JSON.stringify({ inspected: seen.size, accepted: records.length, requests }));
    }
    console.log(JSON.stringify({ page, accepted: records.length, inspected: seen.size }));
    if (!newLinks) break;
  }
} catch (error) { fatal = error.message; }
const fingerprint = createHash("sha256").update(JSON.stringify(records)).digest("hex");
const dataset = { schemaVersion: 1, datasetVersion: `gemstock-${retrievedAt.slice(0, 10)}-${fingerprint.slice(0, 12)}`,
  source: { publisher: "Gemstock", url: sourceUrl, accessedOn: retrievedAt.slice(0, 10), retrievedAt, updatedPeriod: null, qualityReviewed: false, permittedUseConfirmed: false, inputKind: "PUBLIC_LISTING_FACTS", inputSha256: fingerprint }, records,
  collectionReport: { target, accepted: records.length, inspected: seen.size, networkRequests: requests, pages, skipped: reasons, failures, stoppedBy: fatal },
  limitations: ["Asking prices are not realized transactions or validated B2B prices.", "Origin, grades, treatment and certificates are seller declarations; absent fields remain unknown.", "No images, marketing descriptions, certificate files or private data collected.", "Pending domain/permitted-use review; excluded from the evaluation engine."] };
await writeFile("data/references/gemstock-sri-lanka-listings.json", `${JSON.stringify(dataset, null, 2)}\n`);
console.log(JSON.stringify(dataset.collectionReport));
if (fatal || records.length !== target) process.exitCode = 1;
