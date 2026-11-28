import { FOUR_C_WEIGHTS } from "./rules";

export type ReferenceGemstoneComparison = {
  referenceGemstoneId: string;
  referenceId?: string;
  variety: string;
  caratWeight: number;
  referencePrice: number;
  pricePerCarat?: number | null;
  currency: string;
  treatment?: { status: string };
  origin?: { value: string; reliability?: string };
  dataClassification?: string;
  transactionContext?: string;
  marketContext?: string;
  source?: string;
  sourceUrl?: string;
  sourceSeller?: string;
  marketBasis?: string;
  evidenceType?: string;
  transparency?: string | null;
  originalPrice?: number | null;
  originalCurrency?: string;
  originalPriceTotalInr?: number | null;
  originalPricePerCaratInr?: number | null;
  exchangeRateSnapshot?: Record<string, unknown> | null;
  labCertificate?: string;
  labName?: string;
  saleDate?: string;
  sourceEvidence?: string;
  observationDate?: string;

  similarity: {
    color: number | null;
    clarity: number | null;
    cut: number | null;
    cutDimensions: number | null;
    carat: number | null;
    overall: number | null;
  };
};

export function calculateTextMatchSimilarity(
  gemstoneValue?: string | null,
  referenceValue?: string | null
): number {
  if (!gemstoneValue && !referenceValue) return 100;
  // If reference attribute is missing, do NOT treat as a perfect match. Assign neutral 50% uncertainty score.
  if (!referenceValue || referenceValue.trim() === "") {
    return 50;
  }
  if (!gemstoneValue || gemstoneValue.trim() === "") {
    return 50;
  }

  const normalizedGemstoneValue = gemstoneValue
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  const normalizedReferenceValue = referenceValue
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  if (normalizedGemstoneValue === normalizedReferenceValue) {
    return 100;
  }

  // Partial substring match (e.g., "royalblue" contains "blue")
  if (
    normalizedGemstoneValue.includes(normalizedReferenceValue) ||
    normalizedReferenceValue.includes(normalizedGemstoneValue)
  ) {
    return 85;
  }

  return 0;
}

export function calculateMeasurementSimilarity(
  gemstoneValue: number | null | undefined,
  referenceValue: number | null | undefined
): number | null {
  if (
    gemstoneValue == null ||
    referenceValue == null ||
    typeof gemstoneValue !== "number" ||
    typeof referenceValue !== "number" ||
    isNaN(gemstoneValue) ||
    isNaN(referenceValue) ||
    gemstoneValue <= 0 ||
    referenceValue <= 0
  ) {
    return null;
  }

  const smallerValue = Math.min(
    gemstoneValue,
    referenceValue
  );

  const largerValue = Math.max(
    gemstoneValue,
    referenceValue
  );

  return Number(
    ((smallerValue / largerValue) * 100).toFixed(2)
  );
}

export function calculateCutDimensionSimilarity(
  gemstone: CutComparisonInput,
  reference: CutComparisonInput
): number | null {
  const similarities = [
    calculateMeasurementSimilarity(
      gemstone.length,
      reference.length
    ),
    calculateMeasurementSimilarity(
      gemstone.width,
      reference.width
    ),
    calculateMeasurementSimilarity(
      gemstone.depth,
      reference.depth
    ),
  ].filter(
    (value): value is number => value !== null
  );

  if (similarities.length === 0) {
    return null;
  }

  const average =
    similarities.reduce(
      (total, value) => total + value,
      0
    ) / similarities.length;

  return Number(average.toFixed(2));
}

export type ColorComparisonInput = {
  hue?: string | null;
  tone?: string | null;
  saturation?: string | null;
  distribution?: string | null;
  zoning?: string | null;
};

export function calculateColorSimilarity(
  gemstoneColor: ColorComparisonInput,
  referenceColor: ColorComparisonInput
): number {
  const hueSimilarity = calculateTextMatchSimilarity(
    gemstoneColor.hue,
    referenceColor.hue
  );

  const toneSimilarity = calculateTextMatchSimilarity(
    gemstoneColor.tone,
    referenceColor.tone
  );

  const saturationSimilarity = calculateTextMatchSimilarity(
    gemstoneColor.saturation,
    referenceColor.saturation
  );

  const distributionSimilarity = calculateTextMatchSimilarity(
    gemstoneColor.distribution,
    referenceColor.distribution
  );

  const zoningSimilarity = calculateTextMatchSimilarity(
    gemstoneColor.zoning,
    referenceColor.zoning
  );

  const similarity =
    (hueSimilarity +
      toneSimilarity +
      saturationSimilarity +
      distributionSimilarity +
      zoningSimilarity) /
    5;

  return Number(similarity.toFixed(2));
}

export type ClarityComparisonInput = {
  nakedEye?: string | null;
  loupe10x?: string | null;
  inclusionType?: string | null;
  inclusionLocation?: string | null;
  severity?: string | null;
  transparency?: string | null;
};

export function calculateClaritySimilarity(
  gemstoneClarity: ClarityComparisonInput,
  referenceClarity: ClarityComparisonInput
): number {
  // If reference clarity subgrades are missing but transparency is reported
  if (
    (!referenceClarity.nakedEye || referenceClarity.nakedEye === "") &&
    referenceClarity.transparency
  ) {
    const candEyeClean = (gemstoneClarity.nakedEye || "").toLowerCase().includes("clean");
    const refTransparent = referenceClarity.transparency.toLowerCase().includes("transparent");
    const transparencyMatch = (candEyeClean && refTransparent) ? 75 : 55;
    return transparencyMatch;
  }

  const nakedEyeSimilarity = calculateTextMatchSimilarity(
    gemstoneClarity.nakedEye,
    referenceClarity.nakedEye
  );

  const loupe10xSimilarity = calculateTextMatchSimilarity(
    gemstoneClarity.loupe10x,
    referenceClarity.loupe10x
  );

  const inclusionTypeSimilarity = calculateTextMatchSimilarity(
    gemstoneClarity.inclusionType,
    referenceClarity.inclusionType
  );

  const inclusionLocationSimilarity = calculateTextMatchSimilarity(
    gemstoneClarity.inclusionLocation,
    referenceClarity.inclusionLocation
  );

  const severitySimilarity = calculateTextMatchSimilarity(
    gemstoneClarity.severity,
    referenceClarity.severity
  );

  const similarity =
    (nakedEyeSimilarity +
      loupe10xSimilarity +
      inclusionTypeSimilarity +
      inclusionLocationSimilarity +
      severitySimilarity) /
    5;

  return Number(similarity.toFixed(2));
}

export type CutComparisonInput = {
  length: number | null;
  width: number | null;
  depth: number | null;
  symmetry?: string | null;
  polish?: string | null;
  windowing?: string | null;
  extinction?: string | null;
  bulging?: string | null;
  shape?: string | null;
};

export function calculateCutSimilarity(
  gemstoneCut: CutComparisonInput,
  referenceCut: CutComparisonInput
): number {
  const symmetrySimilarity = calculateTextMatchSimilarity(
    gemstoneCut.symmetry,
    referenceCut.symmetry
  );

  const polishSimilarity = calculateTextMatchSimilarity(
    gemstoneCut.polish,
    referenceCut.polish
  );

  const windowingSimilarity = calculateTextMatchSimilarity(
    gemstoneCut.windowing,
    referenceCut.windowing
  );

  const extinctionSimilarity = calculateTextMatchSimilarity(
    gemstoneCut.extinction,
    referenceCut.extinction
  );

  const bulgingSimilarity = calculateTextMatchSimilarity(
    gemstoneCut.bulging,
    referenceCut.bulging
  );

  const observationalAverage =
    (symmetrySimilarity +
      polishSimilarity +
      windowingSimilarity +
      extinctionSimilarity +
      bulgingSimilarity) /
    5;

  const dimensionSimilarity =
    calculateCutDimensionSimilarity(
      gemstoneCut,
      referenceCut
    );

  if (dimensionSimilarity === null) {
    return Number(observationalAverage.toFixed(2));
  }

  const combinedCutSimilarity =
    observationalAverage * 0.75 +
    dimensionSimilarity * 0.25;

  return Number(combinedCutSimilarity.toFixed(2));
}

export function calculateCaratSimilarity(
  gemstoneCaratWeight: number,
  referenceCaratWeight: number
): number {
  if (
    gemstoneCaratWeight <= 0 ||
    referenceCaratWeight <= 0
  ) {
    return 0;
  }

  const smallerWeight = Math.min(
    gemstoneCaratWeight,
    referenceCaratWeight
  );

  const largerWeight = Math.max(
    gemstoneCaratWeight,
    referenceCaratWeight
  );

  const similarity =
    (smallerWeight / largerWeight) * 100;

  return Number(similarity.toFixed(2));
}

export function calculateOverall4CSimilarity(
  colorSimilarity: number,
  claritySimilarity: number,
  cutSimilarity: number,
  caratSimilarity: number
): number {
  const similarity =
    colorSimilarity * FOUR_C_WEIGHTS.color +
    claritySimilarity * FOUR_C_WEIGHTS.clarity +
    cutSimilarity * FOUR_C_WEIGHTS.cut +
    caratSimilarity * FOUR_C_WEIGHTS.carat;

  return Number(similarity.toFixed(2));
}

export type GemstoneForComparison = {
  variety: string;
  color: ColorComparisonInput;
  clarity: ClarityComparisonInput;
  cut: CutComparisonInput;
  caratWeight: number;
};

export type ReferenceForComparison = {
  _id: string;
  referenceId?: string;
  variety: string;
  caratWeight: number;
  referencePrice: number;
  pricePerCarat?: number | null;
  currency: string;
  treatment?: { status: string };
  origin?: { value: string; reliability?: string };
  dataClassification?: string;
  transactionContext?: string;
  marketContext?: string;
  source?: string;
  sourceUrl?: string;
  sourceSeller?: string;
  marketBasis?: string;
  evidenceType?: string;
  transparency?: string | null;
  originalPrice?: number | null;
  originalCurrency?: string;
  originalPriceTotalInr?: number | null;
  originalPricePerCaratInr?: number | null;
  exchangeRateSnapshot?: Record<string, unknown> | null;
  labCertificate?: string;
  labName?: string;
  saleDate?: string;
  sourceEvidence?: string;
  observationDate?: string;
  color: ColorComparisonInput;
  clarity: ClarityComparisonInput;
  cut: CutComparisonInput;
};

export function compareWithReference(
  gemstone: GemstoneForComparison,
  reference: ReferenceForComparison
): ReferenceGemstoneComparison {
  const colorSimilarity = calculateColorSimilarity(
    gemstone.color,
    reference.color
  );

  const claritySimilarity = calculateClaritySimilarity(
    gemstone.clarity,
    reference.clarity
  );

  const cutSimilarity = calculateCutSimilarity(
    gemstone.cut,
    reference.cut
  );

  const cutDimensionSimilarity =
    calculateCutDimensionSimilarity(
      gemstone.cut,
      reference.cut
    );

  const caratSimilarity = calculateCaratSimilarity(
    gemstone.caratWeight,
    reference.caratWeight
  );

  const overallSimilarity =
    calculateOverall4CSimilarity(
      colorSimilarity,
      claritySimilarity,
      cutSimilarity,
      caratSimilarity
    );

  return {
    referenceGemstoneId: reference._id,
    referenceId: reference.referenceId,
    variety: reference.variety,
    caratWeight: reference.caratWeight,
    referencePrice: reference.referencePrice,
    pricePerCarat: reference.pricePerCarat,
    currency: reference.currency,
    treatment: reference.treatment,
    origin: reference.origin,
    dataClassification: reference.dataClassification,
    transactionContext: reference.transactionContext,
    marketContext: reference.marketContext,
    source: reference.source,
    sourceUrl: reference.sourceUrl,
    sourceSeller: reference.sourceSeller,
    marketBasis: reference.marketBasis,
    evidenceType: reference.evidenceType,
    transparency: reference.transparency,
    originalPrice: reference.originalPrice,
    originalCurrency: reference.originalCurrency,
    originalPriceTotalInr: reference.originalPriceTotalInr,
    originalPricePerCaratInr: reference.originalPricePerCaratInr,
    exchangeRateSnapshot: reference.exchangeRateSnapshot,
    labCertificate: reference.labCertificate,
    labName: reference.labName,
    saleDate: reference.saleDate,
    sourceEvidence: reference.sourceEvidence,
    observationDate: reference.observationDate,

    similarity: {
      color: colorSimilarity,
      clarity: claritySimilarity,
      cut: cutSimilarity,
      cutDimensions: cutDimensionSimilarity,
      carat: caratSimilarity,
      overall: overallSimilarity,
    },
  };
}

export function filterReferencesByVariety(
  variety: string,
  references: ReferenceForComparison[]
): ReferenceForComparison[] {
  const normalizedVariety = variety
    .trim()
    .toLowerCase();

  return references.filter(
    (reference) =>
      reference.variety.trim().toLowerCase() ===
      normalizedVariety
  );
}

export function compareWithReferences(
  gemstone: GemstoneForComparison,
  references: ReferenceForComparison[]
): ReferenceGemstoneComparison[] {
  const matchingReferences =
    filterReferencesByVariety(
      gemstone.variety,
      references
    );

  const comparisons = matchingReferences.map(
    (reference) =>
      compareWithReference(gemstone, reference)
  );

  return comparisons.sort(
    (a, b) =>
      (b.similarity.overall ?? 0) -
      (a.similarity.overall ?? 0)
  );
}
