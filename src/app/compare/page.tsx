"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PortalSidebar from "@/components/layout/PortalSidebar";
import AppBackButton from "@/components/layout/AppBackButton";
import GemstoneCompareMatrixView, { GemstoneCompareItem } from "@/components/gemstone/GemstoneCompareMatrixView";
import { Loader2 } from "lucide-react";

interface EvaluationApiItem {
  _id: string;
  stoneId?: string;
  createdAt: string;
  assessmentSnapshot?: Record<string, unknown>;
  gemstoneId?: {
    _id?: string;
    code?: string;
    stoneId?: string;
    variety?: string;
    caratWeight?: number;
    color?: { hue?: string; tone?: string; saturation?: string };
    clarity?: { nakedEye?: string; loupe10x?: string };
    cut?: { length?: number; width?: number; depth?: number; symmetry?: string; polish?: string };
    treatment?: { status?: string };
    origin?: { value?: string; reliability?: string };
    informationReliability?: { origin?: string };
  };
  result?: {
    overall4C?: { score?: number; grade?: string };
    color?: { score?: number };
    clarity?: { score?: number };
    cut?: { score?: number };
    carat?: { score?: number };
  };
  bestReferenceMatch?: {
    similarity?: number;
  };
  priceSuggestion?: {
    status?: string;
    available?: boolean;
    currency?: string;
    min?: number;
    max?: number;
    minimumPrice?: number;
    maximumPrice?: number;
    priceRangeLkr?: { minimum?: number; maximum?: number };
  };
}

function CompareContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [stones, setStones] = useState<GemstoneCompareItem[]>([]);
  const [initialSelectedIds, setInitialSelectedIds] = useState<string[] | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserEvaluations() {
      try {
        const res = await fetch("/api/evaluations");
        if (res.ok) {
          const raw = await res.json();
          if (Array.isArray(raw)) {
            const idsParam = searchParams.get("ids") || searchParams.get("id");
            const requestedIds = idsParam
              ? idsParam.split(",").map((s) => s.trim()).filter(Boolean)
              : [];

            const mapped: GemstoneCompareItem[] = raw.map((item: EvaluationApiItem) => {
              const gem = item.gemstoneId || {};
              const resObj = item.result || {};
              const price = (item.priceSuggestion as {
                status?: string;
                available?: boolean;
                currency?: string;
                min?: number;
                max?: number;
                minimumPrice?: number;
                maximumPrice?: number;
                priceRangeLkr?: { minimum?: number; maximum?: number };
              }) || {};

              const colorScore = resObj.color?.score ? (resObj.color.score / 10).toFixed(1) : "—";
              const clarityScore = resObj.clarity?.score ? (resObj.clarity.score / 10).toFixed(1) : "—";
              const cutScore = resObj.cut?.score ? (resObj.cut.score / 10).toFixed(1) : "—";
              const caratSc = resObj.carat?.score ? (resObj.carat.score / 10).toFixed(1) : "—";
              const caratPts = resObj.carat?.score ? Math.round(resObj.carat.score > 10 ? resObj.carat.score : resObj.carat.score * 10) : null;
              const overallScore = resObj.overall4C?.score ? (resObj.overall4C.score / 10).toFixed(1) : "—";
              const overallPts = resObj.overall4C?.score ? Number(resObj.overall4C.score).toFixed(1) : null;

              const minVal = price.priceRangeLkr?.minimum ?? price.minimumPrice ?? price.min ?? null;
              const maxVal = price.priceRangeLkr?.maximum ?? price.maximumPrice ?? price.max ?? null;
              let rangeText = "Unavailable (Demo / Insufficient Real Evidence)";
              if (
                (price.status === "COMPLETED" || price.available === true) &&
                typeof minVal === "number" &&
                typeof maxVal === "number"
              ) {
                rangeText = `${price.currency || "LKR"} ${Math.round(minVal).toLocaleString()} – ${Math.round(maxVal).toLocaleString()}`;
              }

              const weightNum = gem.caratWeight ? Number(gem.caratWeight) : null;
              const cutObj = gem.cut || (item.assessmentSnapshot?.cut as Record<string, unknown>) || {};
              const len = cutObj.length ? Number(cutObj.length) : null;
              const wid = cutObj.width ? Number(cutObj.width) : null;
              const dep = cutObj.depth ? Number(cutObj.depth) : null;
              const dims = (len && wid && dep) ? `${len} × ${wid} × ${dep} mm` : "Not assessed";

              const customStoneId =
                item.stoneId ||
                gem.stoneId ||
                (typeof (item.assessmentSnapshot?.gemstone as { stoneId?: string } | undefined)?.stoneId === "string"
                  ? (item.assessmentSnapshot?.gemstone as { stoneId?: string }).stoneId
                  : "") ||
                "";

              return {
                id: `EV-${item._id.slice(-6).toUpperCase()}`,
                rawId: item._id,
                customStoneId,
                variety: gem.variety || "Natural Sapphire",
                carat: weightNum ? `${weightNum.toFixed(2)} ct` : "—",
                caratScore: caratPts ? `${caratSc} (${caratPts}/100)` : "—",
                dimensions: dims,
                origin: `${gem.origin?.value || "Unknown"} (${gem.origin?.reliability || "unverified"})`,
                color: `${colorScore} ${gem.color?.hue || ""}`.trim(),
                colorSimilarity: item.bestReferenceMatch?.similarity
                  ? `${Math.round(item.bestReferenceMatch.similarity)}%`
                  : "—",
                clarity: `${clarityScore} ${gem.clarity?.nakedEye || ""}`.trim(),
                cut: `${cutScore} ${gem.cut?.symmetry || ""}`.trim(),
                treatment: gem.treatment?.status || "Unknown",
                isTreatmentBold: gem.treatment?.status === "Untreated",
                overallEvaluation: overallPts ? `${overallPts} / 100 (${overallScore}/10 · ${resObj.overall4C?.grade || "Provisional"})` : `${overallScore} (${resObj.overall4C?.grade || "Provisional"})`,
                suggestedRange: rangeText,
                informationReliability: gem.informationReliability?.origin || "Provisional user-observed",
              };
            });

            setStones(mapped);
            if (requestedIds.length > 0) {
              const matchedIds = mapped
                .filter((s) =>
                  requestedIds.some(
                    (req) =>
                      req === s.rawId ||
                      req.toLowerCase() === s.id.toLowerCase() ||
                      (s.customStoneId && req.toLowerCase() === s.customStoneId.toLowerCase())
                  )
                )
                .map((s) => s.id);
              if (matchedIds.length > 0) {
                setInitialSelectedIds(matchedIds);
              }
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch evaluations for compare:", err);
      } finally {
        setLoading(false);
      }
    }

    loadUserEvaluations();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col md:flex-row font-sans text-[#121824]">
      <PortalSidebar activeItem="compare" />

      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-6 overflow-y-auto min-w-0">
        <AppBackButton inline />
        {loading ? (
          <div className="flex flex-col items-center justify-center p-16 text-[#5B6474]">
            <Loader2 className="w-8 h-8 animate-spin text-[#183B74] mb-2" />
            <p className="text-sm">Loading your saved evaluations...</p>
          </div>
        ) : (
          <GemstoneCompareMatrixView
            stones={stones}
            initialSelectedIds={initialSelectedIds}
            onAddEvaluation={() => router.push("/evaluate/gemstone")}
          />
        )}
      </main>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
