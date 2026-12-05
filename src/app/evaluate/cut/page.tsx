"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEvaluationDraft } from "@/context/EvaluationDraftContext";
import CutSection from "@/components/gemstone/CutSection";
import CutMeasurementGuide from "@/components/gemstone/CutMeasurementGuide";
import LiveScoreSidebar from "@/components/gemstone/LiveScoreSidebar";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CutStepPage() {
  const router = useRouter();
  const { draft, updateDraft } = useEvaluationDraft();

  const hasValidDimensions =
    Number(draft.length) > 0 && Number(draft.width) > 0 && Number(draft.depth) > 0;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasValidDimensions) {
      return;
    }
    router.push("/evaluate/carat");
  };

  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4DDD1] pb-5">
        <div>
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Step 4 of 7 · Cut Evaluation
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
            Evaluate Cut & Proportions
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
            Input millimeter dimensions (Length, Width, Depth), verify auto-calculated ratios, and grade symmetry and polish.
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
            <CutSection
              length={draft.length}
              width={draft.width}
              depth={draft.depth}
              symmetry={draft.symmetry}
              polish={draft.polish}
              windowing={draft.windowing}
              extinction={draft.extinction}
              bulging={draft.bulging}
              onLengthChange={(val) => updateDraft({ length: val })}
              onWidthChange={(val) => updateDraft({ width: val })}
              onDepthChange={(val) => updateDraft({ depth: val })}
              onSymmetryChange={(val) => updateDraft({ symmetry: val })}
              onPolishChange={(val) => updateDraft({ polish: val })}
              onWindowingChange={(val) => updateDraft({ windowing: val })}
              onExtinctionChange={(val) => updateDraft({ extinction: val })}
              onBulgingChange={(val) => updateDraft({ bulging: val })}
            />

            <div className="pt-4">
              <CutMeasurementGuide />
            </div>
          </div>

          {/* Educational Visual Guide & Live Score (4 cols) */}
          <div className="lg:col-span-4 sticky top-20">
            <LiveScoreSidebar activeStep="cut" />
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#E4DDD1]">
          <Link
            href="/evaluate/clarity"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Clarity</span>
          </Link>

          <button
            type="submit"
            disabled={!hasValidDimensions}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs sm:text-sm font-bold text-white transition ${
              hasValidDimensions
                ? "bg-[#0E1A2B] hover:bg-[#183B74] shadow-xs cursor-pointer"
                : "bg-slate-300 text-slate-500 cursor-not-allowed shadow-none"
            }`}
          >
            <span>Continue to Carat Evaluation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
