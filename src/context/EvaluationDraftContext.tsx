"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type InformationReliabilityType =
  | "Measured"
  | "User Observed"
  | "Seller Provided"
  | "Laboratory Verified"
  | "Unverified";

export interface EvaluationDraft {
  // Step 1: Gemstone variety & identification
  variety: string;
  stoneId?: string;
  naturalStatus?: "Natural" | "Lab-Grown" | "Not specified";
  photoUrl?: string;

  // Step 2 / Step 6: Carat & Basic dimensions
  caratWeight: string;
  shape?: string;

  // Step 3: Color
  hue: string;
  tone: string;
  saturation: string;
  distribution: string;
  zoning: string;
  secondaryTone?: string;
  uniformity?: string;

  // Step 4: Clarity
  nakedEye: string;
  loupe10x: string;
  inclusionType: string;
  inclusionLocation: string;
  severity: string;

  // Step 5: Cut
  length: string;
  width: string;
  depth: string;
  symmetry: string;
  polish: string;
  windowing: string;
  extinction: string;
  bulging: string;

  // Step 7: Additional Factors
  treatmentStatus: string;
  treatmentType: string;
  originValue: string;
  originReliability: string;
  recutPotential?: string;
  otherCharacteristics?: string;
  attachedDocument?: string;
  informationReliability: {
    measurements: InformationReliabilityType;
    treatment: InformationReliabilityType;
    origin: InformationReliabilityType;
  };
}

export const initialDraftState: EvaluationDraft = {
  variety: "Blue Sapphire",
  stoneId: "",
  naturalStatus: "Not specified",
  photoUrl: "",
  caratWeight: "",
  shape: "Oval · Mixed Cut",
  hue: "Royal Blue",
  tone: "6",
  saturation: "Vivid",
  distribution: "Even",
  zoning: "None visible",
  secondaryTone: "None",
  uniformity: "Uniform",
  nakedEye: "Clean",
  loupe10x: "Very Slight",
  inclusionType: "Silk needles",
  inclusionLocation: "Near edge — low impact",
  severity: "Minor",
  length: "",
  width: "",
  depth: "",
  symmetry: "Good",
  polish: "Good",
  windowing: "None",
  extinction: "None",
  bulging: "None",
  treatmentStatus: "Unknown",
  treatmentType: "Unverified",
  originValue: "Unknown",
  originReliability: "Unverified",
  recutPotential: "Not recommended — good spread",
  otherCharacteristics: "No colour zoning · No window",
  attachedDocument: "",
  informationReliability: {
    measurements: "Unverified",
    treatment: "Unverified",
    origin: "Unverified",
  },
};

interface EvaluationDraftContextType {
  draft: EvaluationDraft;
  updateDraft: (updates: Partial<EvaluationDraft>) => void;
  resetDraft: () => void;
  isSubmitting: boolean;
  submitError: string | null;
  submitEvaluation: () => Promise<{ success: boolean; evaluationId?: string; error?: string }>;
}

const EvaluationDraftContext = createContext<EvaluationDraftContextType | undefined>(
  undefined
);

const DRAFT_STORAGE_KEY = "open4cs_evaluation_draft_v1";

export function EvaluationDraftProvider({ children }: { children: ReactNode }) {
  // Lazy state initialization from sessionStorage avoiding setState in effect
  const [draft, setDraft] = useState<EvaluationDraft>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<EvaluationDraft>;
          const hydrated: EvaluationDraft = {
            ...initialDraftState,
            ...parsed,
            informationReliability: {
              ...initialDraftState.informationReliability,
              ...(parsed.informationReliability || {}),
            },
          };
          const fallbackKeys: (keyof EvaluationDraft)[] = [
            "variety", "shape", "hue", "tone", "saturation", "distribution", "zoning",
            "nakedEye", "loupe10x", "inclusionType", "inclusionLocation", "severity",
            "symmetry", "polish", "windowing", "extinction", "bulging",
            "treatmentStatus", "treatmentType", "originValue", "originReliability",
            "recutPotential", "otherCharacteristics",
          ];
          for (const key of fallbackKeys) {
            if (!hydrated[key]) {
              (hydrated as unknown as Record<string, unknown>)[key] = initialDraftState[key];
            }
          }
          if (hydrated.shape === "Oval") {
            hydrated.shape = "Oval · Mixed Cut";
          }
          return hydrated;
        }
      } catch {
        // sessionStorage unavailable
      }
    }
    return initialDraftState;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Update draft in state and sync with sessionStorage
  const updateDraft = useCallback((updates: Partial<EvaluationDraft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...updates };

      if (updates.variety && updates.variety !== prev.variety) {
        if (updates.variety === "Padparadscha") {
          const padHues = ["Pinkish Orange", "Orangish Pink", "Orange-Pink", "Sunset Orange", "Salmon Pink"];
          if (!padHues.includes(next.hue)) next.hue = "Pinkish Orange";
        } else if (updates.variety === "Ruby") {
          const rubyHues = ["Pigeon Blood Red", "Vivid Red", "Purplish Red", "Orangish Red"];
          if (!rubyHues.includes(next.hue)) next.hue = "Pigeon Blood Red";
        } else if (updates.variety === "Blue Sapphire") {
          const blueHues = ["Royal Blue", "Cornflower Blue", "Vivid Blue", "Violetish Blue", "Steel Blue", "Teal Blue"];
          if (!blueHues.includes(next.hue)) next.hue = "Royal Blue";
        }
      }

      try {
        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  // Reset draft to initial state and clear sessionStorage
  const resetDraft = useCallback(() => {
    setDraft(initialDraftState);
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSubmitError(null);
  }, []);

  // Full submission calling existing backend APIs with strict validation
  const submitEvaluation = useCallback(async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    const caratWeight = Number(draft.caratWeight);
    if (!caratWeight || caratWeight <= 0) {
      setIsSubmitting(false);
      const errMsg = "A valid positive carat weight is required.";
      setSubmitError(errMsg);
      return { success: false, error: errMsg };
    }

    const length = Number(draft.length);
    const width = Number(draft.width);
    const depth = Number(draft.depth);
    if (!length || length <= 0 || !width || width <= 0 || !depth || depth <= 0) {
      setIsSubmitting(false);
      const errMsg = "Valid positive length, width, and depth measurements are required.";
      setSubmitError(errMsg);
      return { success: false, error: errMsg };
    }

    const payload = {
      stoneId: draft.stoneId?.trim() || "",
      variety: draft.variety || "Blue Sapphire",
      caratWeight,
      color: {
        hue: draft.hue || "Royal Blue",
        tone: draft.tone || "6",
        saturation: draft.saturation || "Vivid",
        distribution: draft.distribution || "Even",
        zoning: draft.zoning || "None",
      },
      clarity: {
        nakedEye: draft.nakedEye || "Clean",
        loupe10x: draft.loupe10x || "Very Slight",
        inclusionType: draft.inclusionType || "",
        inclusionLocation: draft.inclusionLocation || "",
        severity: draft.severity || "Minor",
      },
      cut: {
        length,
        width,
        depth,
        symmetry: draft.symmetry || "Good",
        polish: draft.polish || "Good",
        windowing: draft.windowing || "None",
        extinction: draft.extinction || "None",
        bulging: draft.bulging || "None",
      },
      treatment: {
        status: draft.treatmentStatus || "Unknown",
        type: draft.treatmentType || "Unverified",
      },
      origin: {
        value: draft.originValue || "Unknown",
        reliability: draft.originReliability || "Unverified",
      },
      informationReliability: {
        measurements: draft.informationReliability?.measurements || "Unverified",
        treatment: draft.informationReliability?.treatment || "Unverified",
        origin: draft.informationReliability?.origin || "Unverified",
      },
      photoUrl: draft.photoUrl || "",
      naturalStatus: draft.naturalStatus === "Lab-Grown" ? "Lab-Grown" : "Natural",
    };

    try {
      // Atomic 4Cs evaluation and specimen persistence
      const evalRes = await fetch("/api/evaluations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const evalData = await evalRes.json();
      if (!evalRes.ok) {
        const errMsg = evalData.message || evalData.error || "Evaluation calculation failed.";
        setSubmitError(errMsg);
        setIsSubmitting(false);
        return { success: false, error: errMsg };
      }

      const evaluationId = evalData.evaluationId || evalData.evaluation?._id || evalData.data?._id;

      // Evaluation complete — safely clear draft session storage
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }

      setIsSubmitting(false);
      return { success: true, evaluationId };
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Network error during evaluation.";
      setSubmitError(errMsg);
      setIsSubmitting(false);
      return { success: false, error: errMsg };
    }
  }, [draft]);

  return (
    <EvaluationDraftContext.Provider
      value={{
        draft,
        updateDraft,
        resetDraft,
        isSubmitting,
        submitError,
        submitEvaluation,
      }}
    >
      {children}
    </EvaluationDraftContext.Provider>
  );
}

export function useEvaluationDraft() {
  const context = useContext(EvaluationDraftContext);
  if (!context) {
    throw new Error(
      "useEvaluationDraft must be used within an EvaluationDraftProvider"
    );
  }
  return context;
}
