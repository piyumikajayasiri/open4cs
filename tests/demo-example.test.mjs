import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { buildExampleDraft } from "../src/lib/evaluation/demo-example.ts";
import { observationsFromDraft } from "../src/lib/evaluation/wizard.ts";
import { MOCK_RULES } from "../src/lib/evaluation/mock-rules.ts";
import { MOCK_EXAMPLES } from "../src/lib/evaluation/mock-data.ts";
import { validateEvaluation, evaluateMock } from "../src/lib/evaluation/engine.ts";
import { parseSubmission } from "../src/lib/evaluation/submission.ts";
import { buildReportSnapshot } from "../src/lib/reports/snapshot.ts";
const entry=variety=>({_id:"123456789012345678901234",eligible:true,evaluationVariety:variety,supportedShapes:["OVAL"],supportedHues:variety==="RUBY"?["RED"]:["BLUE"]});
test("example observations are complete, explicitly fictional and do not alter source fixtures",()=>{
 const original=structuredClone(MOCK_EXAMPLES);
 for(const variety of ["RUBY","SAPPHIRE"]){const draft=buildExampleDraft(entry(variety),MOCK_RULES),input=observationsFromDraft(draft);assert.deepEqual(validateEvaluation(input,MOCK_RULES),{});assert.equal(input.variety,variety);assert.equal(input.isDemonstration,true);assert.equal(input.originReliability,"UNVERIFIED");assert.equal(input.price,undefined);assert.equal(input.approval,undefined);}
 assert.deepEqual(MOCK_EXAMPLES,original);
});
test("example respects catalogue shape and hue restrictions, including round dimensions",()=>{
 const configured={...entry("SAPPHIRE"),supportedShapes:["ROUND"],supportedHues:["PINK"]};
 const input=observationsFromDraft(buildExampleDraft(configured,MOCK_RULES));assert.equal(input.shape,"ROUND");assert.equal(input.color.hue,"PINK");assert.equal(input.cut.length,input.cut.width);assert.deepEqual(validateEvaluation(input,MOCK_RULES),{});
 for(const invalid of [{...configured,eligible:false},{...configured,supportedShapes:["CABOCHON"]},{...configured,supportedHues:["ORANGE"]}])assert.throws(()=>buildExampleDraft(invalid,MOCK_RULES));
});
test("demonstration marker survives server canonicalization and cannot be supplied as a string",()=>{
 const input=observationsFromDraft(buildExampleDraft(entry("SAPPHIRE"),MOCK_RULES));
 const parsed=parseSubmission({observations:input,submissionKey:randomUUID()});assert.equal(parsed.input.isDemonstration,true);
 assert.throws(()=>parseSubmission({observations:{...input,isDemonstration:"true"},submissionKey:randomUUID()}));
 const ordinary=structuredClone(MOCK_EXAMPLES.SAPPHIRE);assert.equal(Object.hasOwn(parseSubmission({observations:ordinary,submissionKey:randomUUID()}).input,"isDemonstration"),false);
});
test("saved-report snapshots retain the example warning for full and summary reports",()=>{
 const input=observationsFromDraft(buildExampleDraft(entry("SAPPHIRE"),MOCK_RULES)),result=evaluateMock(input);
 const document={_id:"123456789012345678901234",evaluationId:"DEMO-TEST",inputSnapshot:input,result,priceSuggestion:result.priceSuggestion,ruleVersion:result.ruleVersion,dataKind:"MOCK",createdAt:new Date()};
 for(const reportType of ["FULL","SUMMARY"]){const report=buildReportSnapshot(document,{reportId:"DEMO-REPORT",generatedAt:new Date().toISOString(),reportType,audience:"STUDENT"});assert.ok(report.sections.some(section=>section.title==="Demonstration input"&&section.paragraphs[0].includes("fictional")));}
});
