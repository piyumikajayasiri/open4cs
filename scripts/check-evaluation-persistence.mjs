import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Evaluation from "../src/models/Evaluation.ts";
import MockHistoricalGemstone from "../src/models/MockHistoricalGemstone.ts";
import MockEvaluationRule from "../src/models/MockEvaluationRule.ts";
import { MOCK_DATASET_VERSION, MOCK_EXAMPLES } from "../src/lib/evaluation/mock-data.ts";
import { evaluationStats, persistEvaluation, SubmissionConflict } from "../src/lib/evaluation/persistence.ts";
import { evaluationDetail, ownedEvaluationFilter } from "../src/lib/evaluation/submission.ts";

dotenv.config({ path: ".env.local", quiet: true });
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");
let session;
const owner = new mongoose.Types.ObjectId().toString(), stranger = new mongoose.Types.ObjectId().toString();
try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  await Evaluation.init();
  session = await mongoose.startSession(); session.startTransaction({ readConcern: { level: "snapshot" } });
  const records = await MockHistoricalGemstone.find({ dataKind: "MOCK", datasetVersion: MOCK_DATASET_VERSION, isActive: { $ne: false }, deletedAt: null }).select("-_id -__v").session(session).lean();
  const definitions = await MockEvaluationRule.find({ dataKind: "MOCK", status: "ACTIVE", deletedAt: null }).session(session).lean();
  const rules = Object.fromEntries(definitions.map((entry) => [entry.variety, entry.definition]));
  const key = randomUUID();
  const ruby = await persistEvaluation({ userId: owner, userCategory: "STUDENT", submissionKey: key, input: MOCK_EXAMPLES.RUBY, records, rules, session });
  const retry = await persistEvaluation({ userId: owner, userCategory: "STUDENT", submissionKey: key, input: MOCK_EXAMPLES.RUBY, records: [], rules, session });
  assert.equal(retry.replayed, true); assert.equal(String(retry.document._id), String(ruby.document._id));
  await assert.rejects(persistEvaluation({ userId: owner, userCategory: "STUDENT", submissionKey: key, input: { ...MOCK_EXAMPLES.RUBY, caratWeight: 2 }, records, rules, session }), SubmissionConflict);
  const noPrice = structuredClone(MOCK_EXAMPLES.SAPPHIRE); noPrice.treatment = "UNKNOWN";
  const sapphire = await persistEvaluation({ userId: owner, userCategory: "STUDENT", submissionKey: randomUUID(), input: noPrice, records, rules, session });
  assert.equal(sapphire.document.priceSuggestion.status, "UNAVAILABLE");
  assert.equal(await Evaluation.countDocuments(ownedEvaluationFilter(owner)).session(session), 2);
  const stats = await evaluationStats(owner, session);
  assert.equal(stats.total, 2); assert.equal(stats.priced, ruby.document.priceSuggestion.status === "MOCK_ONLY" ? 1 : 0);
  assert.deepEqual(await evaluationStats(stranger, session), { total: 0, priced: 0, thisMonth: 0 });
  assert.equal(await Evaluation.findOne(ownedEvaluationFilter(stranger, String(ruby.document._id))).session(session), null);
  const stored = await Evaluation.findOne(ownedEvaluationFilter(owner, String(ruby.document._id))).session(session).lean();
  assert.deepEqual(stored.result, ruby.document.result);
  assert.deepEqual(stored.inputSnapshot, MOCK_EXAMPLES.RUBY);
  assert.equal(stored.ruleSnapshot.version, stored.ruleVersion);
  assert.equal(stored.recordSnapshots.length, stored.result.comparables.length);
  const frozenPrice = stored.priceSuggestion.suggestedPrice;
  records[0].totalPrice *= 100;
  rules.RUBY.rangePercentage = 50;
  const again = await Evaluation.findById(stored._id).session(session).lean();
  assert.equal(evaluationDetail(again).result.priceSuggestion.suggestedPrice, frozenPrice);
  await session.abortTransaction();
  assert.equal(await Evaluation.countDocuments(ownedEvaluationFilter(owner)), 0);
  console.log(JSON.stringify({ savedInputsAndResults: true, ruleAndRecordSnapshots: true, retryDoesNotDuplicate: true, mismatchedRetryRejected: true,
    ownerIsolation: true, dashboardCountsFromSavedResults: true, unpricedResultsSaved: true, resultsStableAfterSourceChanges: true, persistedTestEvaluations: 0 }));
} catch (error) {
  if (session?.inTransaction()) await session.abortTransaction();
  console.error(JSON.stringify({ evaluationPersistenceCheck: "FAILED", errorType: error?.name, code: error?.code || null }));
  process.exitCode = 1;
} finally { if (session) await session.endSession(); await mongoose.disconnect(); }
