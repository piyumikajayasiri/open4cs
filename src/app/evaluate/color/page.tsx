"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEvaluationDraft } from "@/context/EvaluationDraftContext";
import ColorSection from "@/components/gemstone/ColorSection";
import ColorVisualGuide from "@/components/gemstone/ColorVisualGuide";
import LiveScoreSidebar from "@/components/gemstone/LiveScoreSidebar";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ColorStepPage() {
  const router = useRouter();
  const { draft, updateDraft } = useEvaluationDraft();

  const isColorValid = Boolean(
    (draft.hue || "Royal Blue") &&
    (draft.tone || "6") &&
    (draft.saturation || "Vivid")
  );

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isColorValid) return;
    router.push("/evaluate/clarity");
  };

  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4DDD1] pb-5">
        <div>
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Step 2 of 7 · Color Evaluation
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
            Evaluate Gemstone Color
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
            Assess primary hue, tone darkness (scale 1–9), saturation intensity (1–6), and color distribution uniformity.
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
            <ColorSection
              variety={draft.variety}
              hue={draft.hue}
              tone={draft.tone}
              saturation={draft.saturation}
              distribution={draft.distribution}
              zoning={draft.zoning}
              secondaryTone={draft.secondaryTone || "None"}
              uniformity={draft.uniformity || "Uniform"}
              onHueChange={(val) => updateDraft({ hue: val })}
              onToneChange={(val) => updateDraft({ tone: val })}
              onSaturationChange={(val) => updateDraft({ saturation: val })}
              onDistributionChange={(val) => updateDraft({ distribution: val })}
              onZoningChange={(val) => updateDraft({ zoning: val })}
              onSecondaryToneChange={(val) => updateDraft({ secondaryTone: val })}
              onUniformityChange={(val) => updateDraft({ uniformity: val })}
            />

            <div className="pt-4">
              <ColorVisualGuide />
            </div>
          </div>

          {/* Educational Visual Guide & Live Score (4 cols) */}
          <div className="lg:col-span-4 sticky top-20">
            <LiveScoreSidebar activeStep="color" />
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#E4DDD1]">
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Gemstone</span>
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#183B74] shadow-xs transition cursor-pointer"
          >
            <span>Continue to Clarity Evaluation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
