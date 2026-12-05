"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEvaluationDraft } from "@/context/EvaluationDraftContext";
import ClaritySection from "@/components/gemstone/ClaritySection";
import ClarityVisualGuide from "@/components/gemstone/ClarityVisualGuide";
import LiveScoreSidebar from "@/components/gemstone/LiveScoreSidebar";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ClarityStepPage() {
  const router = useRouter();
  const { draft, updateDraft } = useEvaluationDraft();

  const isClarityValid = Boolean(
    (draft.nakedEye || "Eye-clean") &&
    (draft.loupe10x || "Very Slight")
  );

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isClarityValid) return;
    router.push("/evaluate/cut");
  };

  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4DDD1] pb-5">
        <div>
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Step 3 of 7 · Clarity Evaluation
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
            Evaluate Gemstone Clarity
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
            Record naked-eye visibility and 10× loupe protocol, inclusion location matrix, and severity rating.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#EBF6F1] text-[#16654B] border border-[#16654B]/25">
            Draft auto-saved
          </span>
        </div>
      </div>

      <form onSubmit={handleContinue} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Inputs (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <ClaritySection
              nakedEye={draft.nakedEye}
              loupe10x={draft.loupe10x}
              inclusionType={draft.inclusionType}
              inclusionLocation={draft.inclusionLocation}
              severity={draft.severity}
              onNakedEyeChange={(val) => updateDraft({ nakedEye: val })}
              onLoupe10xChange={(val) => updateDraft({ loupe10x: val })}
              onInclusionTypeChange={(val) => updateDraft({ inclusionType: val })}
              onInclusionLocationChange={(val) => updateDraft({ inclusionLocation: val })}
              onSeverityChange={(val) => updateDraft({ severity: val })}
            />

            <div className="pt-4">
              <ClarityVisualGuide />
            </div>
          </div>

          {/* Educational Visual Guide & Live Score (4 cols) */}
          <div className="lg:col-span-4 sticky top-20">
            <LiveScoreSidebar activeStep="clarity" />
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#E4DDD1]">
          <Link
            href="/evaluate/color"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Color</span>
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#183B74] shadow-xs transition cursor-pointer"
          >
            <span>Continue to Cut Evaluation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
