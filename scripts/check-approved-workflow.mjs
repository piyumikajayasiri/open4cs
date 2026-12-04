import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import dotenv from "dotenv";
import ApprovedEvaluationRule from "../src/models/ApprovedEvaluationRule.ts";
import Gemstone from "../src/models/Gemstone.ts";
import ReferenceGemstone from "../src/models/ReferenceGemstone.ts";
import Evaluation from "../src/models/Evaluation.ts";
import AdminAudit from "../src/models/AdminAudit.ts";
import { MOCK_EXAMPLES } from "../src/lib/evaluation/mock-data.ts";
import { MOCK_RULES } from "../src/lib/evaluation/mock-rules.ts";
import { requireRuleTransition, evaluateApproved, requireCatalogueInput } from "../src/lib/evaluation/approved-policy.ts";
import { snapshotApprovedEvaluation } from "../src/lib/evaluation/approved-submission.ts";
import { canonicalInput } from "../src/lib/evaluation/submission.ts";
import { createHash } from "node:crypto";

dotenv.config({path:".env.local",quiet:true});
if(!process.env.MONGODB_URI)throw new Error("MONGODB_URI is required.");
const tag=`APPROVED-ROLLBACK-${randomUUID()}`,version=`cags-ruby-v${Date.now()}`;
let session;
try {
  await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000});
  await Promise.all([ApprovedEvaluationRule.init(),Gemstone.init(),ReferenceGemstone.init(),Evaluation.init(),AdminAudit.init()]);
  const original=await ApprovedEvaluationRule.findOne({variety:"RUBY",status:"ACTIVE"}).lean();
  session=await mongoose.startSession();session.startTransaction();
  const [rule]=await ApprovedEvaluationRule.create([{version,variety:"RUBY",status:"DRAFT",definition:{...structuredClone(MOCK_RULES.RUBY),version,dataKind:"REFERENCE",approval:"PENDING",currency:"USD",maximumReferenceAgeDays:365},summary:"Synthetic rollback-only transaction test",evidence:"Synthetic test evidence; never a real CAGS approval",createdBy:"test-author",lastEditedBy:"test-editor"}],{session});
  requireRuleTransition(rule,"SUBMIT","test-author");rule.status="PENDING";rule.revision+=1;await rule.save({session});
  assert.throws(()=>requireRuleTransition(rule,"APPROVE","test-editor",true,"Synthetic review notes for rollback check"));
  requireRuleTransition(rule,"APPROVE","test-reviewer",true,"Synthetic review notes for rollback check");
  await ApprovedEvaluationRule.updateMany({variety:"RUBY",status:"ACTIVE"},{$set:{status:"ARCHIVED"}},{session});
  rule.status="ACTIVE";rule.definition={...rule.definition,approval:"APPROVED"};rule.approvedBy="test-reviewer";rule.approvedAt=new Date();rule.reviewNotes="Synthetic review notes for rollback check";rule.domainReviewConfirmed=true;await rule.save({session});
  assert.equal(await ApprovedEvaluationRule.countDocuments({variety:"RUBY",status:"ACTIVE"}).session(session),1);
  const [entry]=await Gemstone.create([{code:tag,name:tag,species:"Corundum",supportedOrigin:"Sri Lanka",status:"ACTIVE",evaluationVariety:"RUBY",supportedShapes:["OVAL"],supportedHues:["RED","PURPLISH_RED"]}],{session});
  const observation={...structuredClone(MOCK_EXAMPLES.RUBY),catalogueId:String(entry._id)};
  const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Colombo"});
  const records=[];
  for(let index=0;index<2;index++){
    const [reference]=await ReferenceGemstone.create([{referenceId:`${tag}-${index}`,dataKind:"REFERENCE",variety:"RUBY",caratWeight:observation.caratWeight,shape:observation.shape,color:observation.color,clarity:observation.clarity,cut:observation.cut,treatment:{status:observation.treatment},origin:{value:"Sri Lanka",reliability:"UNVERIFIED"},referencePrice:1000+index*100,currency:"USD",priceBasis:"B2B_QUOTE",source:"Synthetic rollback-only source",sourceDate:today,description:"Synthetic data that must never persist",verificationStatus:"VERIFIED",qualityReviewed:true,permittedUseConfirmed:true,createdBy:"reference-author",verifiedBy:"reference-reviewer",verifiedAt:new Date()}],{session});
    records.push({id:reference.referenceId,dataKind:"REFERENCE",datasetVersion:`${tag}-r0`,observations:observation,totalPrice:reference.referencePrice,currency:"USD",priceBasis:"B2B_QUOTE",recordedAt:today,source:reference.source,description:reference.description,verificationStatus:reference.verificationStatus,qualityReviewed:reference.qualityReviewed,permittedUseConfirmed:reference.permittedUseConfirmed,createdBy:reference.createdBy,verifiedBy:reference.verifiedBy,verifiedAt:reference.verifiedAt});
  }
  const catalogue={...entry.toObject(),_id:String(entry._id)};
  requireCatalogueInput(catalogue,rule,observation);
  const result=evaluateApproved(observation,rule,records);
  assert.equal(result.priceSuggestion.status,"AVAILABLE");
  const snapshot=snapshotApprovedEvaluation(observation,result,rule.toObject(),records,catalogue);
  const userId=new mongoose.Types.ObjectId(),submissionKey=randomUUID();
  const inputHash=createHash("sha256").update(JSON.stringify(canonicalInput(observation))).digest("hex");
  const [saved]=await Evaluation.create([{...snapshot,userId,submissionKey,inputHash,evaluationId:tag,userCategory:"STUDENT"}],{session});
  assert.equal(saved.dataKind,"REFERENCE");assert.equal(saved.recordSnapshots.length,2);assert.equal(saved.ruleSnapshot.review.approvedBy,"test-reviewer");
  const stored=await Evaluation.findOne({userId,submissionKey}).session(session).lean();assert.equal(stored.inputHash,inputHash);
  assert.equal(await Evaluation.countDocuments({_id:saved._id,userId:new mongoose.Types.ObjectId()}).session(session),0);
  entry.status="INACTIVE";await entry.save({session});assert.throws(()=>requireCatalogueInput({...entry.toObject(),_id:String(entry._id)},rule,observation));
  const unchanged=await Evaluation.findById(saved._id).session(session).lean();assert.equal(unchanged.catalogueSnapshot.status,"ACTIVE");
  await AdminAudit.create([{actorId:"rollback-check",actorName:"Rollback-only check",action:"CHECK",entity:"APPROVED_RULE",entityId:tag,summary:"Synthetic workflow check; must not persist"}],{session});
  await session.abortTransaction();
  assert.equal(await ApprovedEvaluationRule.countDocuments({version}),0);assert.equal(await Gemstone.countDocuments({code:tag}),0);
  assert.equal(await ReferenceGemstone.countDocuments({referenceId:{$in:[`${tag}-0`,`${tag}-1`]}}),0);
  assert.equal(await Evaluation.countDocuments({evaluationId:tag}),0);assert.equal(await AdminAudit.countDocuments({entityId:tag}),0);
  if(original)assert.equal(await ApprovedEvaluationRule.countDocuments({_id:original._id,status:"ACTIVE"}),1);
  console.log("PASS: independent review, active-version switch, catalogue gating, real-reference evaluation, saved evidence and ownership checks; transaction aborted and all temporary records absent.");
} catch(error) {
  console.error("Approved workflow check failed:",error instanceof Error?error.message:"Unknown failure");process.exitCode=1;
} finally {
  if(session?.inTransaction())await session.abortTransaction();await session?.endSession();await mongoose.disconnect();
}
