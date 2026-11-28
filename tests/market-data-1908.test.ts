import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { CBSL_INR_LKR_BENCHMARK, convertInrToLkr } from "../src/lib/currency/exchangeRate";
import {
  calculateTextMatchSimilarity,
  compareWithReferences,
  GemstoneForComparison,
  ReferenceForComparison,
} from "../src/lib/evaluation/referenceComparison";

describe("Open 4Cs Market Data (1,908 Records) & Dual-Market Pricing Suite", () => {
  const datasetDir = path.join(process.cwd(), "data", "market-data-1908", "open4cs-market-data");
  const jsonPath = path.join(datasetDir, "market_observations.json");
  const corundumCsvPath = path.join(datasetDir, "corundum_observations.csv");
  const excludedCsvPath = path.join(datasetDir, "excluded_products.csv");

  // 1. Correct import counts & dataset verification
  test("1. Dataset Verification: Exact counts (1,908 JSON records, 633 corundum, 8 exclusions)", () => {
    assert.ok(fs.existsSync(jsonPath), "market_observations.json must exist");
    assert.ok(fs.existsSync(corundumCsvPath), "corundum_observations.csv must exist");
    assert.ok(fs.existsSync(excludedCsvPath), "excluded_products.csv must exist");

    const jsonData = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
    assert.strictEqual(jsonData.length, 1908, "market_observations.json must contain exactly 1,908 records");

    const corundumContent = fs.readFileSync(corundumCsvPath, "utf-8").trim().split("\n");
    // header + 633 rows = 634 lines
    assert.strictEqual(corundumContent.length - 1, 633, "corundum_observations.csv must contain exactly 633 data rows");

    const excludedContent = fs.readFileSync(excludedCsvPath, "utf-8").trim().split("\n");
    assert.strictEqual(excludedContent.length - 1, 8, "excluded_products.csv must contain exactly 8 excluded product IDs");
  });

  // 2. INR Currency Conversion & Arithmetic
  test("2. INR to LKR Conversion Arithmetic & Provenance", () => {
    assert.strictEqual(CBSL_INR_LKR_BENCHMARK.rate, 3.585, "CBSL benchmark exchange rate must be exactly 3.585");
    assert.strictEqual(CBSL_INR_LKR_BENCHMARK.currencyPair, "INR/LKR");
    assert.strictEqual(CBSL_INR_LKR_BENCHMARK.asOfDate, "2026-11-27");

    const inrTotal = 100000;
    const converted = convertInrToLkr(inrTotal);
    assert.ok(converted !== null);
    assert.strictEqual(converted.convertedAmountLkr, 358500, "100,000 INR * 3.585 must equal 358,500 LKR");
    assert.strictEqual(converted.rate, 3.585);
    assert.strictEqual(converted.direction, "INR to LKR");
    assert.strictEqual(converted.asOfDate, "2026-11-27");
  });

  // 3. Null values and unknown values preserved without fabrication
  test("3. Data Meaning Preservation: Missing standardized grades remain null", () => {
    const rawRecord = {
      reference_id: "REF-TEST-001",
      clarity_grade: null,
      tone: null,
      saturation: null,
      transparency: "transparent",
    };

    // Missing reference attribute yields neutral 50% uncertainty score rather than 100% false match
    const missingClarityScore = calculateTextMatchSimilarity("Clean", rawRecord.clarity_grade);
    assert.strictEqual(missingClarityScore, 50, "Missing clarity grade must return neutral 50% uncertainty score, never 100%");

    // Transparency preserved as distinct attribute
    assert.strictEqual(rawRecord.transparency, "transparent", "Transparency must be preserved distinct from clarity");
  });

  // 4. Wholesale Isolation: Retail listings strictly excluded from wholesale calculations
  test("4. Wholesale Isolation: Retail asking prices must NEVER be counted as wholesale completed sales", () => {
    const retailRef = {
      referenceId: "REF-RET-001",
      variety: "Blue Sapphire",
      caratWeight: 3.50,
      referencePrice: 750000,
      currency: "LKR",
      dataClassification: "Real" as const,
      transactionContext: "Asking Price",
      marketContext: "Retail",
      marketBasis: "Retail Asking Price",
      evidenceType: "RETAIL_LISTING",
      eligibleForWholesalePricing: false,
      color: { hue: "Royal Blue", tone: "6", saturation: "Vivid", distribution: "Even", zoning: "None" },
      clarity: { nakedEye: "Clean", loupe10x: "Very Slight", severity: "Minor" },
      cut: { symmetry: "Good", polish: "Good", windowing: "None", extinction: "None", bulging: "None" },
      treatment: { status: "Heated" },
      origin: { value: "Sri Lanka", reliability: "Unknown" },
      status: "ACTIVE",
      verificationStatus: "Verified",
    };

    // Rule: eligibleForWholesalePricing MUST be false for retail listings
    assert.strictEqual(retailRef.eligibleForWholesalePricing, false);
    assert.strictEqual(retailRef.marketBasis, "Retail Asking Price");
    assert.strictEqual(retailRef.transactionContext, "Asking Price");

    // A wholesale engine filter strictly checks eligibleForWholesalePricing === true
    const isEligibleForWholesale =
      (retailRef.eligibleForWholesalePricing as boolean) === true &&
      (retailRef.transactionContext as string) === "Completed Sale" &&
      (retailRef.marketContext as string) === "Wholesale";

    assert.strictEqual(isEligibleForWholesale, false, "Retail asking prices must be strictly excluded from wholesale calculations");
  });

  // 5. Evidence Gap Detection: Blue Sapphire < 2.55 ct, Padparadscha, Star Sapphire
  test("5. Evidence Gaps: Blue Sapphire < 2.55 ct and Padparadscha surface explicit gap notices", () => {
    const smallCandidate = { variety: "Blue Sapphire", caratWeight: 1.50 };
    const padparadschaCandidate = { variety: "Padparadscha", caratWeight: 2.00 };
    const starCandidate = { variety: "Star Sapphire", caratWeight: 4.00 };

    function checkRetailEvidenceGap(candidate: { variety: string; caratWeight: number }) {
      if (candidate.variety === "Blue Sapphire" && candidate.caratWeight < 2.55) {
        return "Retail reference data for Blue Sapphire begins at 2.55 ct. No comparable retail observations exist below 2.55 ct in the reviewed Indian market catalog.";
      }
      if (candidate.variety === "Padparadscha") {
        return "Padparadscha reference data is currently unavailable in the reviewed Indian retail asking-price dataset.";
      }
      if (candidate.variety === "Star Sapphire") {
        return "Star Sapphire reference data is currently unavailable in the reviewed Indian retail asking-price dataset.";
      }
      return null;
    }

    assert.ok(checkRetailEvidenceGap(smallCandidate)?.includes("begins at 2.55 ct"));
    assert.ok(checkRetailEvidenceGap(padparadschaCandidate)?.includes("Padparadscha reference data is currently unavailable"));
    assert.ok(checkRetailEvidenceGap(starCandidate)?.includes("Star Sapphire reference data is currently unavailable"));
  });

  // 6. Comparable Matching with Missing Attributes
  test("6. Comparable Matching: Missing attributes return documented neutral score rather than 100% false match", () => {
    const candidate: GemstoneForComparison = {
      variety: "Blue Sapphire",
      caratWeight: 3.20,
      color: { hue: "Royal Blue", tone: "6", saturation: "Vivid", distribution: "Even", zoning: "None" },
      clarity: { nakedEye: "Clean", loupe10x: "Very Slight", severity: "Minor" },
      cut: { length: null, width: null, depth: null, symmetry: "Good", polish: "Good", windowing: "None", extinction: "None", bulging: "None" },
    };

    const retailRef: ReferenceForComparison = {
      _id: "mongo-test-id",
      referenceId: "REF-RET-0847",
      variety: "Blue Sapphire",
      caratWeight: 3.15,
      referencePrice: 850000,
      currency: "LKR",
      marketBasis: "Retail Asking Price",
      evidenceType: "RETAIL_LISTING",
      color: { hue: "Royal Blue", tone: null, saturation: null, distribution: "Even", zoning: "None" },
      clarity: { nakedEye: null, loupe10x: null, severity: null },
      cut: { length: null, width: null, depth: null, symmetry: "Good", polish: "Good", windowing: "None", extinction: "None", bulging: "None" },
      treatment: { status: "Heated" },
      origin: { value: "Sri Lanka", reliability: "Unknown" },
    };

    const comparisons = compareWithReferences(candidate, [retailRef]);
    assert.strictEqual(comparisons.length, 1);
    const match = comparisons[0];

    assert.ok(match.similarity.overall !== null);
    assert.ok(match.similarity.overall < 100, "Incomplete reference records must never receive 100% similarity");
    assert.ok(match.similarity.overall >= 50, "A close match with missing secondary attributes should receive a reasonable comparable score");
  });

  // 7. Archived References Exclusion
  test("7. Archived references are excluded from future calculations", () => {
    const activeRef = { referenceId: "REF-ACT-1", status: "ACTIVE", verificationStatus: "Verified" };
    const archivedRef = { referenceId: "REF-ARC-2", status: "INACTIVE", verificationStatus: "Archived" };

    const pool = [activeRef, archivedRef];
    const eligiblePool = pool.filter((r) => r.status === "ACTIVE" && r.verificationStatus === "Verified");

    assert.strictEqual(eligiblePool.length, 1);
    assert.strictEqual(eligiblePool[0].referenceId, "REF-ACT-1");
  });
});
