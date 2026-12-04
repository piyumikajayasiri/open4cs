import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const input = await readFile(new URL("../data/references/ceylon-gem-market-2026.source.txt", import.meta.url), "utf8");
const fingerprint = createHash("sha256").update(input).digest("hex");
const source = {
  publisher: "Ceylon Gem Market", title: "Sri Lanka Gems Price List 2026",
  url: "https://www.ceylongemmarket.com/sri-lanka-gems-price-list/",
  updatedPeriod: "2026-09", updatedPeriodPrecision: "MONTH", accessedOn: "2026-11-10",
  sourceLocationCheckedOn: "2026-11-10", inputKind: "USER_SUPPLIED_TEXT", inputSha256: fingerprint,
  qualityReviewed: false, permittedUseConfirmed: false,
};
const datasetVersion = `cgm-2026-${fingerprint.slice(0, 12)}`;
const number = (value) => Number(value.replaceAll(",", ""));
const records = [];
function add(id, type, hue, section, values) {
  records.push({ recordId: `CGM26-${id}`, dataKind: "MARKET_REFERENCE", recordType: type,
    variety: "SAPPHIRE", hue, origin: { value: "Sri Lanka", basis: "SOURCE_CONTEXT", independentlyVerified: false },
    sourceSection: section, verificationStatus: "PENDING", engineEligible: false, currency: "USD",
    priceBasis: "RETAIL_ESTIMATE", treatment: null, shape: null, clarity: null, cut: null,
    tone: null, saturation: null, certification: null, weight: null, price: null, ...values });
}
for (const [name, hue] of [["Blue", "BLUE"], ["Yellow", "YELLOW"], ["Pink", "PINK"], ["Purple", "PURPLE"]]) {
  const row = input.match(new RegExp(`^${name} Sapphire\\s+US\\$([\\d,]+)\\s*[–-]\\s*\\$([\\d,]+)\\+`, "m"));
  if (!row) throw new Error(`Missing source range: ${name} Sapphire`);
  add(`CATEGORY-${hue}`, "CATEGORY_RANGE", hue, "Gemstone price overview", {
    price: { kind: "INDICATIVE_RANGE", quotedLowerPerCarat: number(row[1]), quotedUpperPerCarat: number(row[2]), upperOpenEnded: true, guaranteedBounds: false },
  });
}
for (const [label, id, weight] of [
  ["Around 1 ct", "AROUND-1CT", { kind: "APPROXIMATE_VALUE", value: 1 }],
  ["Around 2 ct", "AROUND-2CT", { kind: "APPROXIMATE_VALUE", value: 2 }],
  ["Around 3–4 ct", "AROUND-3-4CT", { kind: "APPROXIMATE_RANGE", lower: 3, upper: 4 }],
  ["Around 5–9 ct", "AROUND-5-9CT", { kind: "APPROXIMATE_RANGE", lower: 5, upper: 9 }],
]) {
  const row = input.match(new RegExp(`^${label}\\s+US\\$([\\d,]+)\\s*[–-]\\s*\\$([\\d,]+)\\+`, "m"));
  if (!row) throw new Error(`Missing source weight range: ${label}`);
  add(`BLUE-${id}`, "WEIGHT_RANGE", "BLUE", "Blue sapphire weight guide", { weight,
    price: { kind: "INDICATIVE_RANGE", quotedLowerPerCarat: number(row[1]), quotedUpperPerCarat: number(row[2]), upperOpenEnded: true, guaranteedBounds: false } });
}
if (!input.includes("10 ct and above\tIndividual valuation")) throw new Error("Missing individual-assessment source note.");
add("BLUE-10CT-PLUS", "INDIVIDUAL_ASSESSMENT_NOTE", "BLUE", "Blue sapphire weight guide", {
  weight: { kind: "LOWER_BOUND", lower: 10 }, note: "The source provides no fixed price range for this weight category.",
});
const listing = input.match(/a (\d+\.\d+) ct vivid heated pink sapphire was listed at about US\$([\d,]+)\/ct, while a (\d+\.\d+) ct light unheated stone was listed around US\$([\d,]+)\/ct/);
if (!listing) throw new Error("Missing source-reported pink listing examples.");
for (const [weight, price, treatment, descriptor] of [
  [number(listing[1]), number(listing[2]), "HEATED", "Vivid pink"],
  [number(listing[3]), number(listing[4]), "UNHEATED", "Light pink"],
]) {
  add(`PINK-LISTING-${String(weight).replace(".", "-")}CT`, "REPORTED_LISTING", "PINK", "Pink sapphire size examples", {
    priceBasis: "RETAIL_ASKING_PRICE", treatment,
    treatmentEvidence: "SOURCE_REPORTED_NOT_LAB_VERIFIED", weight: { kind: "REPORTED_VALUE", value: weight },
    price: { kind: "APPROXIMATE_QUOTE", quotedPerCarat: price }, sourceColorDescription: descriptor,
    note: "Example reported by the guide; original listing, exact listing date, sale outcome and complete 4Cs have not been verified.",
  });
}
const dataset = { schemaVersion: 1, datasetVersion, source, records,
  limitations: ["Retail guidance and source-reported asking prices, not confirmed sales or B2B quotations.",
    "Open-ended guide figures are not guaranteed minimums or maximums.",
    "Missing 4C observations remain null. No hypothetical gemstones or total sale prices were generated.",
    "No ruby prices are provided. Unsupported varieties and specialty sapphire categories were excluded.",
    "Source location confirmation is not domain validation or permission to republish. All records remain pending review and excluded from the engine."] };
await writeFile(new URL("../data/references/ceylon-gem-market-2026.json", import.meta.url), `${JSON.stringify(dataset, null, 2)}\n`);
console.log(JSON.stringify({ datasetVersion, generated: records.length, categories: 4, weightRanges: 4, individualAssessmentNotes: 1, reportedListings: 2, rubyRecords: 0 }));
