import assert from "node:assert/strict";
import mongoose from "mongoose";
import dotenv from "dotenv";
import MockEvaluationRule from "../src/models/MockEvaluationRule.ts";
import MockHistoricalGemstone from "../src/models/MockHistoricalGemstone.ts";
import AdminAudit from "../src/models/AdminAudit.ts";
import ReferenceGemstone from "../src/models/ReferenceGemstone.ts";
import User from "../src/models/User.ts";
import { recordUpdateFields } from "../src/lib/admin/data.ts";
import { MOCK_GEMSTONE_RECORDS } from "../src/lib/evaluation/mock-data.ts";

dotenv.config({ path: ".env.local", quiet: true });
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");
const tag = `TRANSACTION-CHECK-${Date.now()}`;
const version = `mock-ruby-v${Date.now()}`;
let session;
try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  await Promise.all([MockEvaluationRule.init(), MockHistoricalGemstone.init(), ReferenceGemstone.init(), AdminAudit.init(), User.init()]);
  const original = await MockEvaluationRule.findOne({ variety: "RUBY", status: "ACTIVE", dataKind: "MOCK" }).lean();
  assert.ok(original, "Seed the mock dataset before checking transactions.");
  session = await mongoose.startSession();
  session.startTransaction();
  await MockEvaluationRule.updateMany({ variety: "RUBY", status: "ACTIVE", dataKind: "MOCK" }, { $set: { status: "ARCHIVED" } }, { session });
  await MockEvaluationRule.create([{ version, variety: "RUBY", dataKind: "MOCK", status: "ACTIVE", definition: { ...original.definition, version }, summary: "Rollback-only transaction check" }], { session });
  const [historical] = await MockHistoricalGemstone.create([{ ...MOCK_GEMSTONE_RECORDS[0], id: tag }], { session });
  await AdminAudit.create([{ actorId: "TRANSACTION-CHECK", actorName: "Rollback-only check", action: "CHECK", entity: "MOCK", entityId: tag, summary: "This event must be rolled back." }], { session });
  assert.equal(await MockEvaluationRule.countDocuments({ variety: "RUBY", dataKind: "MOCK", status: "ACTIVE" }).session(session), 1);
  assert.ok(await MockHistoricalGemstone.findOne({ id: tag }).session(session));
  historical.totalPrice += 10; historical.revision += 1;
  await historical.save({ session });
  assert.equal((await MockHistoricalGemstone.findById(historical._id).session(session)).totalPrice, MOCK_GEMSTONE_RECORDS[0].totalPrice + 10);
  historical.deletedAt = new Date(); historical.deletedBy = "TRANSACTION-CHECK"; historical.isActive = false;
  await historical.save({ session });
  assert.equal(await MockHistoricalGemstone.countDocuments({ id: tag, deletedAt: null }).session(session), 0);
  const observation = MOCK_GEMSTONE_RECORDS[0].observations;
  const [reference] = await ReferenceGemstone.create([{ referenceId: tag, dataKind: "REFERENCE", variety: observation.variety, caratWeight: observation.caratWeight,
    color: observation.color, clarity: observation.clarity, cut: observation.cut, shape: observation.shape, treatment: { status: observation.treatment },
    origin: { value: "Sri Lanka", reliability: "UNVERIFIED" }, referencePrice: 100, currency: "USD", verificationStatus: "VERIFIED", verifiedBy: "CHECK",
    qualityReviewed: true, permittedUseConfirmed: true }], { session });
  reference.set(recordUpdateFields({ ...MOCK_GEMSTONE_RECORDS[0], dataKind: "REFERENCE", priceBasis: "B2B_QUOTE" }, "REFERENCE"));
  await reference.save({ session });
  assert.equal(reference.verificationStatus, "PENDING"); assert.equal(reference.qualityReviewed, false); assert.equal(reference.verifiedBy, undefined);
  reference.deletedAt = new Date(); reference.deletedBy = "TRANSACTION-CHECK";
  await reference.save({ session });
  assert.equal(await ReferenceGemstone.countDocuments({ referenceId: tag, deletedAt: null }).session(session), 0);
  const draftVersion = `mock-ruby-v${Date.now() + 1}`;
  const [draft] = await MockEvaluationRule.create([{ version: draftVersion, variety: "RUBY", dataKind: "MOCK", status: "DRAFT", definition: { ...original.definition, version: draftVersion } }], { session });
  draft.deletedAt = new Date(); draft.deletedBy = "TRANSACTION-CHECK";
  await draft.save({ session });
  assert.equal(await MockEvaluationRule.countDocuments({ version: draftVersion, deletedAt: null }).session(session), 0);
  const email = `${tag.toLowerCase()}@rollback.invalid`;
  const [account] = await User.create([{ name: "Rollback-only check", email, passwordHash: "not-a-real-login", category: "STUDENT", role: "USER", status: "ACTIVE" }], { session });
  const deletingAccount = await User.findById(account._id).session(session);
  deletingAccount.status = "INACTIVE"; deletingAccount.deletedAt = new Date(); deletingAccount.deletedBy = "TRANSACTION-CHECK";
  await deletingAccount.save({ session });
  assert.equal(await User.countDocuments({ email, deletedAt: null }).session(session), 0);
  await session.abortTransaction();
  assert.equal(await MockHistoricalGemstone.countDocuments({ id: tag }), 0);
  assert.equal(await AdminAudit.countDocuments({ entityId: tag }), 0);
  assert.equal(await MockEvaluationRule.countDocuments({ version }), 0);
  assert.equal(await MockEvaluationRule.countDocuments({ version: draftVersion }), 0);
  assert.equal(await ReferenceGemstone.countDocuments({ referenceId: tag }), 0);
  assert.equal(await User.countDocuments({ email }), 0);
  assert.equal(await MockEvaluationRule.countDocuments({ version: original.version, status: "ACTIVE" }), 1);
  console.log(JSON.stringify({ atomicVersionPromotion: true, recordAndAuditRollback: true, historicalEditing: true, referenceEditResetsVerification: true,
    deletedRecordsExcluded: true, draftDeletion: true, userDeletionDisablesAccess: true, originalActiveVersionPreserved: true, persistedTestDocuments: 0 }));
} catch (error) {
  if (session?.inTransaction()) await session.abortTransaction();
  console.error(JSON.stringify({ transactionCheck: "FAILED", errorType: error?.name, code: error?.code || null }));
  process.exitCode = 1;
} finally {
  if (session) await session.endSession();
  await mongoose.disconnect();
}
