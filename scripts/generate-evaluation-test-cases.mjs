import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { MOCK_EXAMPLES, MOCK_GEMSTONE_RECORDS, MOCK_DATASET_VERSION } from "../src/lib/evaluation/mock-data.ts";
import { MOCK_RULES } from "../src/lib/evaluation/mock-rules.ts";
import { evaluateMock, validateEvaluation } from "../src/lib/evaluation/engine.ts";

const cases = [];
function add(id, name, variety, change, expectedStatus, invalidFields = []) {
  const input = structuredClone(MOCK_EXAMPLES[variety]);
  change(input);
  const errors = validateEvaluation(input, MOCK_RULES);
  assert.deepEqual(Object.keys(errors).sort(), [...invalidFields].sort(), `${id}: unexpected validation result`);
  const result = invalidFields.length ? null : evaluateMock(input, MOCK_GEMSTONE_RECORDS, MOCK_RULES);
  if (result) assert.equal(result.priceSuggestion.status, expectedStatus, `${id}: unexpected price status`);
  cases.push({ id, name, observations: input, expected: result ? {
    validation: "VALID", saveAllowed: true, ruleVersion: result.ruleVersion, scores: result.scores,
    measurements: result.measurements, priceSuggestion: result.priceSuggestion, comparableCount: result.comparables.length,
  } : { validation: "INVALID", saveAllowed: false, errors } });
}
add("TC-01", "Heated oval ruby with matching historical fixtures", "RUBY", () => {}, "MOCK_ONLY");
add("TC-02", "Unheated oval blue sapphire with matching historical fixtures", "SAPPHIRE", () => {}, "MOCK_ONLY");
add("TC-03", "Heated oval pink sapphire", "SAPPHIRE", (input) => { input.color.hue = "PINK"; input.treatment = "HEATED"; }, "MOCK_ONLY");
add("TC-04", "Heated oval yellow sapphire", "SAPPHIRE", (input) => { input.color.hue = "YELLOW"; input.treatment = "HEATED"; }, "MOCK_ONLY");
add("TC-05", "Unknown treatment: save scores without a price", "SAPPHIRE", (input) => { input.treatment = "UNKNOWN"; }, "UNAVAILABLE");
add("TC-06", "Emerald cut: no matching mock historical shapes", "SAPPHIRE", (input) => { input.shape = "EMERALD"; }, "UNAVAILABLE");
add("TC-07", "Large weight: no comparable mock weight coverage", "RUBY", (input) => { input.caratWeight = 50; }, "UNAVAILABLE");
add("TC-08", "Zero carat weight is rejected", "RUBY", (input) => { input.caratWeight = 0; }, null, ["caratWeight"]);
add("TC-09", "Fractional tone is rejected", "SAPPHIRE", (input) => { input.color.tone = 5.5; }, null, ["color.tone"]);
add("TC-10", "Length shorter than width is rejected", "SAPPHIRE", (input) => { input.cut.length = 5; }, null, ["cut.length"]);
add("TC-11", "Round shape with excessive length-width ratio is rejected", "SAPPHIRE", (input) => { input.shape = "ROUND"; }, null, ["cut.width"]);
add("TC-12", "Ruby with unsupported blue hue is rejected", "RUBY", (input) => { input.color.hue = "BLUE"; }, null, ["color.hue"]);
await mkdir("data/testing", { recursive: true });
const dataset = { schemaVersion: 1, dataKind: "SOFTWARE_TEST_INPUTS", purpose: "Manual form, engine and API testing; not market evidence or database seed data.",
  baseline: { historicalDataset: MOCK_DATASET_VERSION, rules: Object.values(MOCK_RULES).map((rule) => rule.version) },
  notes: ["Synthetic observation fixtures, kept outside real market-reference collections.", "Expected values use the source-controlled mock history and rules. Active database rule/data edits can change scores and prices.", "For API tests, POST observations plus a new UUID v4 submissionKey to /api/evaluations while signed in. Do not submit the expected block as observations.", "The wizard may prevent selecting an invalid hue or accepting a fractional tone before submission; API tests can exercise these invalid combinations directly.", "Do not bulk-seed these cases into the reference or historical collections."], cases };
await writeFile("data/testing/evaluation-test-cases.json", `${JSON.stringify(dataset, null, 2)}\n`);
const rows = cases.slice(0, 2).map((item) => item.observations);
const fields = [["Variety", "variety"], ["Origin", "origin"], ["Origin source", "originReliability"], ["Shape", "shape"], ["Treatment", "treatment"], ["Weight (ct)", "caratWeight"], ["Hue", "color.hue"], ["Tone", "color.tone"], ["Saturation", "color.saturation"], ["Distribution", "color.distribution"], ["Zoning", "color.zoning"], ["Naked eye", "clarity.nakedEye"], ["10× loupe", "clarity.loupe10x"], ["Inclusion severity", "clarity.severity"], ["Length (mm)", "cut.length"], ["Width (mm)", "cut.width"], ["Depth (mm)", "cut.depth"], ["Symmetry", "cut.symmetry"], ["Polish", "cut.polish"], ["Windowing", "cut.windowing"], ["Extinction", "cut.extinction"], ["Bulging", "cut.bulging"]];
const get = (input, path) => path.split(".").reduce((value, key) => value[key], input);
const guide = ["# Evaluation test dataset", "", "12 labelled software test cases. No database import is performed.", "", "## Two ready-to-enter examples", "", "Enter either column at `/evaluate`. Option labels use spaces instead of underscores.", "", "| Field | TC-01 Ruby | TC-02 Blue sapphire |", "| --- | --- | --- |", ...fields.map(([label, path]) => `| ${label} | ${get(rows[0], path)} | ${get(rows[1], path)} |`), "", "## Expected results", "", "These expectations use the source-controlled mock rules/history. Changes to active database data or rules can change results.", "", "| Case | Expected behavior |", "| --- | --- |", ...cases.map((item) => `| ${item.id}: ${item.name} | ${item.expected.validation === "INVALID" ? `Reject: ${Object.keys(item.expected.errors).join(", ")}` : `Save; overall ${item.expected.scores.overall}/10; ${item.expected.priceSuggestion.status === "MOCK_ONLY" ? `USD ${item.expected.priceSuggestion.minimumPrice}–${item.expected.priceSuggestion.maximumPrice} mock range` : "price unavailable"}`} |`), "", "## JSON / API use", "", "Full observations and expected outcomes are in `evaluation-test-cases.json`.", "For a signed-in API test, submit one case's `observations` and a fresh UUID v4", "`submissionKey` to `POST /api/evaluations`. The expected block is for comparison", "only. Do not import this dataset into real reference or historical collections.", ""];
await writeFile("data/testing/evaluation-test-cases.md", guide.join("\n"));
console.log(JSON.stringify({ generated: cases.length, priced: 4, validWithoutPrice: 3, invalid: 5, examples: cases.slice(0, 2).map(({ id, expected }) => ({ id, scores: expected.scores, price: expected.priceSuggestion })) }));
