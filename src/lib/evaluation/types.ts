export type EvaluationStatus =
  | "PENDING"
  | "COMPLETED"
  | "UNAVAILABLE";

export type BaseEvaluationResult = {
  status: EvaluationStatus;
  reason: string;
};

export type ScoredEvaluationResult = BaseEvaluationResult & {
  score: number | null;
};

export type Overall4CEvaluationResult = ScoredEvaluationResult & {
  weights: {
    color: number;
    clarity: number;
    cut: number;
    carat: number;
  };
};

export type Variety = "RUBY" | "SAPPHIRE";
export type Grade = "EXCELLENT" | "GOOD" | "FAIR" | "POOR";
export type Severity = "NONE" | "MINOR" | "MODERATE" | "SEVERE";
export type Treatment = "UNHEATED" | "HEATED" | "UNKNOWN";
export type Hue = "RED" | "PURPLISH_RED" | "BLUE" | "PINK" | "YELLOW" | "GREEN" | "PURPLE" | "COLORLESS";

export interface EvaluationInput {
  catalogueId?: string;
  variety: Variety | string;
  origin: string;
  originReliability?: "LAB_VERIFIED" | "SELLER_PROVIDED" | "UNVERIFIED" | string;
  treatment: Treatment | string;
  caratWeight: number;
  shape?: "OVAL" | "ROUND" | "CUSHION" | "PEAR" | "EMERALD" | string;
  color: {
    hue: Hue | string;
    tone: number | string;
    saturation: "WEAK" | "MEDIUM" | "STRONG" | "VIVID" | string;
    distribution?: "EVEN" | "UNEVEN" | string;
    zoning?: Severity | string;
  };
  clarity: {
    nakedEye?: "CLEAN" | "SLIGHTLY_INCLUDED" | "INCLUDED" | string;
    loupe10x?: "MINOR" | "MODERATE" | "HEAVY" | string;
    severity?: Severity | string;
    [key: string]: unknown;
  };
  cut: {
    length: number;
    width: number;
    depth: number;
    symmetry?: Grade | string;
    polish?: Grade | string;
    windowing?: Severity | string;
    extinction?: Severity | string;
    bulging?: Severity | string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface RuleSet {
  version: string;
  variety: Variety | string;
  dataKind: "MOCK" | string;
  approval: "PROVISIONAL" | string;
  hues: readonly Hue[] | readonly string[];
  toneRange: readonly [number, number];
  weights: { color: number; clarity: number; cut: number; carat: number };
  depthRanges: Record<string, readonly [number, number]>;
  rangePercentage: number;
  scoring: {
    severityPenalty: Record<Severity, number>;
    qualityScore: Record<Grade, number>;
    saturationScore: Record<string, number>;
    nakedEyeScore: Record<string, number>;
    loupeScore: Record<string, number>;
    tonePenaltyPerStep: number;
    unevenDistributionPenalty: number;
    depthPenalty: number;
    caratBands: { minimum: number; score: number }[];
  };
  matching: {
    relativeWeightTolerance: number;
    maxComponentScoreDifference: number;
    minimumComparables: number;
    maximumComparables: number;
  };
  pricing: {
    adjustmentPerScorePoint: number;
    maximumAdjustmentPercentage: number;
  };
  [key: string]: unknown;
}

export interface MockGemstoneRecord {
  id: string;
  dataKind: "MOCK";
  datasetVersion: string;
  observations: EvaluationInput;
  currency: "USD";
  priceBasis: "MOCK_B2B";
  totalPrice: number;
  recordedAt: string;
  source: string;
  description: string;
  isActive?: boolean;
  deletedAt?: string | Date | null;
}

export interface SriLankanReference {
  id: string;
  dataKind: "REFERENCE";
  origin: "Sri Lanka" | string;
  variety: Variety | string;
  source: string;
  sourceDate: string;
  qualityReviewed: boolean;
  permittedUseConfirmed: boolean;
  priceBasis: "RETAIL_ESTIMATE" | "B2B_QUOTE" | "COMPLETED_SALE" | string;
  currency: string;
  totalPrice: number;
}
