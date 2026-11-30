import fs from "fs";
import path from "path";
import { generateEvaluationPdf, ReportData } from "../src/lib/report/generateEvaluationPdf";

async function run() {
  const outDir = path.join(process.cwd(), "sample-reports", "test-scenarios");
  fs.mkdirSync(outDir, { recursive: true });

  const baseReport: ReportData = {
    reportTitle: "Open 4Cs Gemstone Assessment Report",
    evaluationId: "CEY-TEST-FULL-2026",
    generatedAt: "2026-11-30T10:00:00.000Z",
    evaluationDate: "2026-11-30",
    user: { name: "Dr. Thasneem Mohamed, Senior Gemologist", category: "Certified Appraiser" },
    gemstone: {
      variety: "Blue Sapphire",
      caratWeight: 3.45,
      color: { hue: "Royal Blue", tone: "6 - Medium Dark", saturation: "6 - Vivid", distribution: "Even", zoning: "None" },
      clarity: { nakedEye: "Eye-clean", loupe10x: "Very Slight", severity: "Minor" },
      cut: { length: 9.85, width: 7.92, depth: 5.12, symmetry: "Very Good", polish: "Excellent", shape: "Cushion", cutStyle: "Modified Brilliant" },
      treatment: { status: "Untreated", type: "None", notes: "No indication of thermal enhancement observed under gemmological microscope." },
      origin: { value: "Sri Lanka", reliability: "Laboratory Verified", deposit: "Ratnapura Primary Metamorphic Deposit" },
      informationReliability: { measurements: "Measured", treatment: "Laboratory Verified", origin: "Laboratory Verified" },
      photoUrl: "/images/gemstones/ceylon-blue-sapphire.jpg",
    },
    scores: { overall: 94.8, color: 96.0, clarity: 94.0, cut: 92.5, carat: 96.0 },
    priceSuggestion: {
      available: true,
      suggestedPrice: 3450000,
      minimumPrice: 3105000,
      maximumPrice: 3795000,
      currency: "LKR",
      priceLkr: 3450000,
      priceUsd: 11340,
      pricePerCaratLkr: 1000000,
      pricePerCaratUsd: 3287,
      priceRangeLkr: { minimum: 3105000, maximum: 3795000 },
      priceRangeUsd: { minimum: 10206, maximum: 12474 },
      evidenceBasis: "Verified Wholesale Completed Sales",
      sourceMarket: "Colombo & Beruwala B2B Trade Exchange",
      marketBasis: "Wholesale B2B Clearing",
      comparablesCount: 4,
      exchangeRate: { rate: 304.25, source: "Central Bank of Sri Lanka (CBSL)", asOfDate: "2026-11-28", isAvailable: true },
      isRealMarketData: true,
    },
    referenceComparison: { available: true, referenceName: "Ratnapura High-Grade Corundum Lot #402", similarity: 93.5 },
    recommendations: [
      "Specimen exhibits quintessential Royal Blue saturation with exceptional natural brilliance.",
      "Preserve accredited independent gemmological laboratory reports with stone.",
      "Pavilion depth ratio is optimal at 64.6% with zero noticeable extinction window.",
    ],
    ruleVersion: "Open 4Cs Engine v4.2",
    userStatement: "Certified evaluation issued under Open 4Cs Institutional Standards.",
    disclaimer: "Algorithmic decision-support model. Not an independent laboratory identification certificate.",
  };

  // 1. Fully Completed Evaluation
  const pdf1 = await generateEvaluationPdf(baseReport);
  fs.writeFileSync(path.join(outDir, "1-fully-completed.pdf"), pdf1);
  console.log("✓ Generated 1-fully-completed.pdf");

  // 2. Missing Optional Information (no photo, missing dimensions, unknown treatment/origin)
  const rep2: ReportData = {
    ...baseReport,
    evaluationId: "CEY-TEST-MISSING-OPTIONAL",
    gemstone: {
      variety: "Blue Sapphire",
      caratWeight: 2.10,
      color: { hue: "Cornflower Blue" },
      clarity: { nakedEye: "Slight inclusions" },
      cut: { shape: "Oval" }, // missing length, width, depth, symmetry, polish
      treatment: null,
      origin: null,
      informationReliability: {},
      photoUrl: "", // missing image
    },
    scores: { overall: 78.0, color: 82.0, clarity: 76.0, cut: 70.0, carat: 84.0 },
    recommendations: [],
  };
  const pdf2 = await generateEvaluationPdf(rep2);
  fs.writeFileSync(path.join(outDir, "2-missing-optional.pdf"), pdf2);
  console.log("✓ Generated 2-missing-optional.pdf");

  // 3. Long Reference List (with 6 contributing comparables to test Page 3 content-aware extra page)
  const rep3: ReportData = {
    ...baseReport,
    evaluationId: "CEY-TEST-LONG-REFLIST",
    priceSuggestion: {
      ...baseReport.priceSuggestion,
      comparablesCount: 6,
      contributingComparables: [
        { referenceId: "REF-RET-0012", variety: "Blue Sapphire", caratWeight: 3.12, referencePrice: 890000, currency: "INR", pricePerCaratLkr: 1022000, similarity: 94, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
        { referenceId: "REF-RET-0145", variety: "Blue Sapphire", caratWeight: 3.40, referencePrice: 950000, currency: "INR", pricePerCaratLkr: 1002000, similarity: 92, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
        { referenceId: "REF-RET-0310", variety: "Blue Sapphire", caratWeight: 3.25, referencePrice: 910000, currency: "INR", pricePerCaratLkr: 1003500, similarity: 91, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
        { referenceId: "REF-RET-0522", variety: "Blue Sapphire", caratWeight: 3.60, referencePrice: 1020000, currency: "INR", pricePerCaratLkr: 1015000, similarity: 89, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
        { referenceId: "REF-RET-0780", variety: "Blue Sapphire", caratWeight: 3.55, referencePrice: 990000, currency: "INR", pricePerCaratLkr: 999800, similarity: 88, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
        { referenceId: "REF-RET-0914", variety: "Blue Sapphire", caratWeight: 3.30, referencePrice: 930000, currency: "INR", pricePerCaratLkr: 1010200, similarity: 87, marketContext: "Retail Asking", sourceSeller: "Only Natural Gemstones" },
      ],
    },
  };
  const pdf3 = await generateEvaluationPdf(rep3);
  fs.writeFileSync(path.join(outDir, "3-long-reference-list.pdf"), pdf3);
  console.log("✓ Generated 3-long-reference-list.pdf");

  // 4. Unavailable Price (evidence gap)
  const rep4: ReportData = {
    ...baseReport,
    evaluationId: "CEY-TEST-UNAVAIL-PRICE",
    priceSuggestion: {
      available: false,
      suggestedPrice: null,
      minimumPrice: null,
      maximumPrice: null,
      currency: null,
      evidenceBasis: "None",
      evidenceGapMessage: "Blue sapphire retail asking price models require stones >= 2.55 ct. Candidate stone (1.80 ct) falls outside reviewed benchmark observations.",
      reason: "Insufficient comparable evidence in local database.",
    },
  };
  const pdf4 = await generateEvaluationPdf(rep4);
  fs.writeFileSync(path.join(outDir, "4-unavailable-price.pdf"), pdf4);
  console.log("✓ Generated 4-unavailable-price.pdf");

  // 5. Retail Asking-Price Estimate (Indian retail market basis)
  const rep5: ReportData = {
    ...baseReport,
    evaluationId: "CEY-TEST-RETAIL-ASKING",
    priceSuggestion: {
      ...baseReport.priceSuggestion,
      suggestedPrice: 1184000,
      minimumPrice: 1065600,
      maximumPrice: 1302400,
      priceLkr: 1184000,
      priceRangeLkr: { minimum: 1065600, maximum: 1302400 },
      pricePerCaratLkr: 592000,
      evidenceBasis: "Retail Asking Price",
      marketBasis: "Retail Asking Price",
      sourceMarket: "Indian Retail Market (Only Natural Gemstones)",
      basisExplanation: "Retail asking price estimate based on 256 reviewed dealer listings with dated CBSL currency conversion.",
      activeEstimateState: "INDICATIVE_RETAIL_ASKING",
      comparablesCount: 256,
    },
    referenceComparison: { available: true, referenceName: "Only Natural Gemstones Catalog Lot REF-RET-0847", similarity: 91.0 },
  };
  const pdf5 = await generateEvaluationPdf(rep5);
  fs.writeFileSync(path.join(outDir, "5-retail-asking-price.pdf"), pdf5);
  console.log("✓ Generated 5-retail-asking-price.pdf");

  // 6. Long Treatment and Origin Notes & Long Identifier
  const rep6: ReportData = {
    ...baseReport,
    evaluationId: "CEY-8AD0A76F-EXTENDED-AUDIT-IDENTIFIER-2026-SRI-LANKA",
    gemstone: {
      ...baseReport.gemstone,
      treatment: { status: "Heated with flux / borax residues (lab verified by SSEF & GIA dual-report protocol)" },
      origin: { value: "Sri Lanka (Elahera alluvial river basin deposit, confirmed by trace-element LA-ICP-MS analysis)" },
      cut: { ...baseReport.gemstone.cut, shape: "Cushion Modified Brilliant Cut with Precision Stepped Facets" },
    },
    recommendations: [
      "Due to documented flux residues, high-temperature thermal history requires mandatory disclosure on all commercial invoices and appraisal certificates.",
      "LA-ICP-MS spectroscopy confirms classic Sri Lankan trace-element profile with low iron and elevated titanium/gallium ratios.",
      "Check facet junctions under polarizing immersion cell to inspect stress patterns around reheated zircon crystals.",
    ],
  };
  const pdf6 = await generateEvaluationPdf(rep6);
  fs.writeFileSync(path.join(outDir, "6-long-treatment-origin.pdf"), pdf6);
  console.log("✓ Generated 6-long-treatment-origin.pdf");
}

run().catch(console.error);
