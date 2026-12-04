import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { config } from "dotenv";
import MarketReference from "../src/models/MarketReference.ts";
import AdminAudit from "../src/models/AdminAudit.ts";

config({ path: ".env.local", quiet: true });
const args = process.argv.slice(2);
if (args.some((arg) => !["--apply", "--dry-run", "--gemstock"].includes(arg)) || args.includes("--apply") && args.includes("--dry-run")) throw new Error("Use --dry-run or --apply, optionally with --gemstock.");
const path = args.includes("--gemstock") ? "../data/references/gemstock-sri-lanka-listings.json" : "../data/references/ceylon-gem-market-2026.json";
const dataset = JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
if (!dataset.datasetVersion || !dataset.source?.url || !Array.isArray(dataset.records) || !dataset.records.length) throw new Error("Incomplete reference dataset.");
const documents = dataset.records.map((record) => ({ ...record, source: dataset.source, datasetVersion: dataset.datasetVersion }));
if (new Set(documents.map((record) => record.recordId)).size !== documents.length) throw new Error("Duplicate source records.");
if (args.includes("--gemstock") && new Set(documents.map((record) => record.sourceUrl)).size !== documents.length) throw new Error("Duplicate listing URLs.");
for (const record of documents) {
  if (record.verificationStatus !== "PENDING" || record.engineEligible !== false || record.source.qualityReviewed !== false || record.source.permittedUseConfirmed !== false) throw new Error("Source records must remain pending and excluded from the engine.");
  if (record.price?.kind === "INDICATIVE_RANGE" && (!(record.price.quotedLowerPerCarat > 0) || record.price.quotedUpperPerCarat < record.price.quotedLowerPerCarat || record.price.upperOpenEnded !== true)) throw new Error("Invalid or incorrectly bounded source range.");
  if (record.price?.kind === "APPROXIMATE_QUOTE" && !(record.price.quotedPerCarat > 0)) throw new Error("Invalid source quote.");
  if (record.recordType === "INDIVIDUAL_ASSESSMENT_NOTE" && record.price !== null) throw new Error("The individual-assessment note has no price.");
  if (record.recordType === "INDIVIDUAL_LISTING") {
    if (record.priceBasis !== "RETAIL_ASKING_PRICE" || record.currency !== "USD" || record.price?.kind !== "LISTING_QUOTE" || !Number.isFinite(record.price.quotedTotal) || record.price.quotedTotal <= 0 || !Number.isFinite(record.weight?.value) || record.weight.value <= 0 || new URL(record.sourceUrl).origin !== "https://gemstock.org" || record.origin?.value !== "Sri Lanka" || record.selection !== "Loose stone") throw new Error("Invalid individual listing evidence.");
    if (record.price.derivedPerCarat !== Math.round(record.price.quotedTotal / record.weight.value * 100) / 100) throw new Error("Invalid derived price per carat.");
  }
  await new MarketReference(record).validate();
}
console.log(JSON.stringify({ mode: args.includes("--apply") ? "APPLY" : "PREVIEW", collection: "market_reference_records", records: documents.length, status: "PENDING", engineEligible: false }));
if (args.includes("--apply")) {
  let session;
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    await MarketReference.init(); await AdminAudit.init();
    session = await mongoose.startSession();
    const inserted = await session.withTransaction(async () => {
      let added = 0;
      for (const record of documents) {
        const result = await MarketReference.updateOne({ datasetVersion: record.datasetVersion, recordId: record.recordId }, { $setOnInsert: record }, { upsert: true, session, timestamps: false });
        added += result.upsertedCount;
      }
      if (added) await AdminAudit.create([{ actorId: "SCRIPT:import-market-references", actorName: "Market reference import script", action: "MARKET_REFERENCE_IMPORTED", entity: "MARKET_REFERENCE", entityId: dataset.datasetVersion,
        summary: `Imported ${added} pending source-derived retail reference records.`, after: { source: dataset.source, count: added, recordIds: documents.map((record) => record.recordId), engineEligible: false } }], { session });
      return added;
    });
    const stored = await MarketReference.countDocuments({ datasetVersion: dataset.datasetVersion });
    if (stored !== documents.length) throw new Error("Stored source dataset count does not match the export.");
    const totalMarketReferences = await MarketReference.countDocuments();
    const excluded = await MarketReference.countDocuments({ datasetVersion: dataset.datasetVersion, engineEligible: false, verificationStatus: "PENDING" });
    if (excluded !== stored) throw new Error("Imported references must remain pending and excluded.");
    console.log(JSON.stringify({ inserted, preservedExisting: documents.length - inserted, stored, totalMarketReferences, engineEligible: false }));
  } catch (error) { console.error(`Reference import failed (${error.name}). No partial transaction was committed.`); process.exitCode = 1; }
  finally { if (session) await session.endSession(); await mongoose.disconnect(); }
}
