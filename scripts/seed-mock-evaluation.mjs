import mongoose from "mongoose";
import dotenv from "dotenv";
import MockHistoricalGemstone from "../src/models/MockHistoricalGemstone.ts";
import MockEvaluationRule from "../src/models/MockEvaluationRule.ts";
import { MOCK_GEMSTONE_RECORDS, MOCK_DATASET_VERSION, MOCK_EXAMPLES } from "../src/lib/evaluation/mock-data.ts";
import { MOCK_RULES } from "../src/lib/evaluation/mock-rules.ts";
import { evaluateMock, validateRuleCatalog } from "../src/lib/evaluation/engine.ts";

dotenv.config({ path: ".env.local", quiet: true });
if (process.argv.slice(2).some((arg) => !["--apply", "--dry-run"].includes(arg))) throw new Error("Use --dry-run or --apply.");
if (process.argv.includes("--apply") && process.argv.includes("--dry-run")) throw new Error("Choose --dry-run or --apply, not both.");
validateRuleCatalog(MOCK_RULES);
for (const variety of ["RUBY", "SAPPHIRE"]) evaluateMock(MOCK_EXAMPLES[variety], MOCK_GEMSTONE_RECORDS, MOCK_RULES);
console.log(JSON.stringify({ datasetVersion: MOCK_DATASET_VERSION, records: MOCK_GEMSTONE_RECORDS.length, rules: Object.keys(MOCK_RULES).length,
  destinations: ["mock_historical_gemstones", "mock_evaluation_rules"], mode: process.argv.includes("--apply") ? "APPLY" : "PREVIEW" }));

if (!process.argv.includes("--apply")) {
  console.log("Preview only. Add --apply to insert missing mock records and rules. Existing records are preserved.");
} else {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI must be configured in .env.local.");
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    await Promise.all([MockHistoricalGemstone.init(), MockEvaluationRule.init()]);
    const histories = await MockHistoricalGemstone.bulkWrite(MOCK_GEMSTONE_RECORDS.map((record) => ({
      updateOne: { filter: { id: record.id, dataKind: "MOCK", datasetVersion: MOCK_DATASET_VERSION }, update: { $setOnInsert: record }, upsert: true, timestamps: false },
    })));
    const rules = await MockEvaluationRule.bulkWrite(Object.values(MOCK_RULES).map((definition) => ({
      updateOne: { filter: { version: definition.version, dataKind: "MOCK" }, update: { $setOnInsert: {
        version: definition.version, variety: definition.variety, dataKind: "MOCK", status: "ACTIVE", definition,
      } }, upsert: true, timestamps: false },
    })));
    console.log(JSON.stringify({ insertedHistoricalRecords: histories.upsertedCount, insertedRules: rules.upsertedCount,
      modifiedExistingHistoricalRecords: histories.modifiedCount, modifiedExistingRules: rules.modifiedCount }));
    const storedRecords = await MockHistoricalGemstone.find({ dataKind: "MOCK", datasetVersion: MOCK_DATASET_VERSION, isActive: { $ne: false }, deletedAt: null }).lean();
    const storedRules = await MockEvaluationRule.find({ dataKind: "MOCK", status: "ACTIVE", deletedAt: null }).lean();
    const catalog = {};
    for (const variety of ["RUBY", "SAPPHIRE"]) {
      const versions = storedRules.filter((rule) => rule.variety === variety);
      if (versions.length !== 1) throw new Error("Review conflicting active mock rule versions.");
      catalog[variety] = versions[0].definition;
    }
    for (const variety of ["RUBY", "SAPPHIRE"]) {
      const result = evaluateMock(MOCK_EXAMPLES[variety], storedRecords, catalog);
      console.log(JSON.stringify({ verifiedVariety: variety, ruleVersion: result.ruleVersion, comparableCount: result.comparables.length, priceStatus: result.priceSuggestion.status, mockPriceUSD: result.priceSuggestion.suggestedPrice }));
    }
  } catch {
    // Never print connection details or a URI from a driver error.
    console.error("Mock seeding failed. Check database access and mock collection ID conflicts; rerunning safely inserts missing records.");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
