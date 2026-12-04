import mongoose from "mongoose";
import dotenv from "dotenv";
import { randomUUID } from "node:crypto";
import User from "../src/models/User.ts";
import Evaluation from "../src/models/Evaluation.ts";
import { MOCK_EXAMPLES, MOCK_GEMSTONE_RECORDS } from "../src/lib/evaluation/mock-data.ts";
import { MOCK_RULES } from "../src/lib/evaluation/mock-rules.ts";
import { evaluateMock } from "../src/lib/evaluation/engine.ts";
import { snapshotEvaluation } from "../src/lib/evaluation/submission.ts";
import { buildGuidance } from "../src/lib/evaluation/guidance.ts";
import { hashInput } from "../src/lib/evaluation/persistence.ts";

dotenv.config({ path: ".env.local", quiet: true });
const args = process.argv.slice(2), owners = [];
let apply = false, dryRun = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--apply") apply = true;
  else if (args[i] === "--dry-run") dryRun = true;
  else if (args[i] === "--owner-id" && /^[0-9a-f]{24}$/i.test(args[i + 1] || "")) owners.push(args[++i].toLowerCase());
  else throw new Error("Use --owner-id <existing user ID> with --dry-run or --apply.");
}
if (apply && dryRun || !owners.length) throw new Error("Choose an existing owner and one execution mode.");
const keys = { RUBY: "f0364e09-2a36-448c-a980-bb2c9024e111", SAPPHIRE: "f0364e09-2a36-448c-a980-bb2c9024e222" };
const samples = Object.entries(MOCK_EXAMPLES).map(([variety, input]) => {
  const rule = MOCK_RULES[variety], result = evaluateMock(input, MOCK_GEMSTONE_RECORDS, MOCK_RULES);
  return { variety, input, rule, result, snapshot: snapshotEvaluation(input, result, rule, MOCK_GEMSTONE_RECORDS) };
});
console.log(JSON.stringify({ mode: apply ? "APPLY" : "PREVIEW", owners: new Set(owners).size, samplesPerOwner: samples.length, dataKind: "MOCK", changesToRulesOrPricingEvidence: false }));
if (apply) {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    await Evaluation.init();
    for (const ownerId of new Set(owners)) {
      const owner = await User.findOne({ _id: ownerId, status: "ACTIVE", deletedAt: null }).select("category").lean();
      if (!owner) throw new Error("Choose an existing active sample owner.");
      const session = await mongoose.startSession();
      try {
        const saved = await session.withTransaction(async () => {
          const results = [];
          for (const sample of samples) {
            const filter = { userId: ownerId, submissionKey: keys[sample.variety] };
            const existing = await Evaluation.findOne(filter).session(session).lean();
            if (existing) {
              if (existing.dataKind !== "MOCK" || existing.inputHash !== hashInput(sample.input)) throw new Error("Existing sample differs; it was not overwritten.");
              results.push({ id: String(existing._id), variety: sample.variety, reused: true });
              continue;
            }
            const guidanceSnapshot = buildGuidance(sample.input, sample.result, sample.rule, owner.category);
            const [created] = await Evaluation.create([{ ...sample.snapshot, ...filter, evaluationId: `SAMPLE-WALKTHROUGH-${sample.variety}-${randomUUID()}`, userCategory: owner.category, inputHash: hashInput(sample.input), guidanceSnapshot }], { session });
            results.push({ id: String(created._id), variety: sample.variety, reused: false });
          }
          return results;
        });
        console.log(JSON.stringify({ ownerId, evaluations: saved }));
      } finally { await session.endSession(); }
    }
  } catch (error) {
    console.error(error?.message === "Choose an existing active sample owner." || error?.message === "Existing sample differs; it was not overwritten." ? error.message : "Sample preparation failed; no real pricing evidence was changed. Check database access.");
    process.exitCode = 1;
  } finally { await mongoose.disconnect(); }
}
