"use client";

import React, { useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEvaluationDraft } from "@/context/EvaluationDraftContext";
import BasicInformation, { GEMSTONE_VARIETIES } from "@/components/gemstone/BasicInformation";
import { ArrowRight, RotateCcw, Play } from "lucide-react";

function GemstoneStepContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { draft, updateDraft, resetDraft } = useEvaluationDraft();

  // If URL has ?variety=..., preselect that variety (e.g. from Gemstone Guide)
  useEffect(() => {
    const varietyParam = searchParams.get("variety");
    if (varietyParam) {
      const lower = varietyParam.toLowerCase();
      if (lower.includes("ruby")) {
        updateDraft({ variety: "Ruby" });
      } else if (lower.includes("pad")) {
        updateDraft({ variety: "Padparadscha" });
      } else if (lower.includes("blue")) {
        updateDraft({ variety: "Blue Sapphire" });
      }
    }
  }, [searchParams, updateDraft]);

  const isSupportedVariety = useMemo(() => {
    const found = GEMSTONE_VARIETIES.find(
      (v) =>
        v.id.toLowerCase() === draft.variety.toLowerCase() ||
        v.name.toLowerCase() === draft.variety.toLowerCase() ||
        (draft.variety.toLowerCase().includes("blue") && v.id === "Blue Sapphire") ||
        (draft.variety.toLowerCase().includes("pad") && v.id === "Padparadscha") ||
        (draft.variety.toLowerCase().includes("ruby") && v.id === "Ruby")
    );
    return found ? found.isSupported : false;
  }, [draft.variety]);

  const hasExistingDraft = Boolean(
    draft.caratWeight || draft.length || draft.width || draft.depth || draft.stoneId || draft.photoUrl
  );

  const handleStartNew = () => {
    resetDraft();
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupportedVariety) {
      alert("Evaluation is currently supported only for Blue Sapphire, Padparadscha, and Ruby.");
      return;
    }
    router.push("/evaluate/color");
  };

  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4DDD1] pb-5">
        <div>
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Step 1 of 7 · Gemstone Category & Origin Nature
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
            Gemstone Variety & Photographic Evidence
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
            Select the corundum variety, natural geological status, and attach optional photographic references.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {hasExistingDraft && (
            <>
              <button
                type="button"
                onClick={() => router.push("/evaluate/color")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1A2B] text-xs font-semibold text-white hover:bg-[#183B74] transition shadow-2xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Resume Draft</span>
              </button>

              <button
                type="button"
                onClick={handleStartNew}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D6CEC0] bg-white text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] hover:text-[#0E1A2B] transition shadow-2xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#5B6474]" />
                <span>Start New</span>
              </button>
            </>
          )}

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EBF6F1] text-[#16654B] border border-[#16654B]/25">
            Draft active
          </span>
        </div>
      </div>

      <form onSubmit={handleContinue} className="space-y-8">
        <BasicInformation
          variety={draft.variety}
          onVarietyChange={(val) => updateDraft({ variety: val })}
          gemstoneCode={draft.stoneId}
          onGemstoneCodeChange={(val) => updateDraft({ stoneId: val })}
          naturalStatus={draft.naturalStatus || "Not specified"}
          onNaturalStatusChange={(val) => updateDraft({ naturalStatus: val })}
          shape={draft.shape || "Oval · Mixed Cut"}
          onShapeChange={(val) => updateDraft({ shape: val })}
          photoUrl={draft.photoUrl || ""}
          onPhotoChange={(val) => updateDraft({ photoUrl: val })}
        />

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#E4DDD1]">
          <Link
            href="/dashboard"
            className="rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] transition"
          >
            Cancel & Exit
          </Link>

          <button
            type="submit"
            disabled={!isSupportedVariety}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition ${
              isSupportedVariety
                ? "bg-[#0E1A2B] hover:bg-[#183B74] cursor-pointer"
                : "bg-[#D6CEC0] text-[#5B6474] cursor-not-allowed shadow-none"
            }`}
          >
            <span>Continue to Color Evaluation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default function GemstoneStepPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading gemstone selection...</div>}>
      <GemstoneStepContent />
    </Suspense>
  );
}
