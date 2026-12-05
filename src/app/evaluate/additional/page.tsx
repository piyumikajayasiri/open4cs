"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEvaluationDraft, InformationReliabilityType } from "@/context/EvaluationDraftContext";
import AdditionalInformationSection from "@/components/gemstone/AdditionalInformationSection";
import InformationReliabilityCard from "@/components/gemstone/InformationReliabilityCard";
import LiveScoreSidebar from "@/components/gemstone/LiveScoreSidebar";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function AdditionalStepPage() {
  const router = useRouter();
  const { draft, updateDraft } = useEvaluationDraft();

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/evaluate/review");
  };

  const handleReliabilityChange = (
    field: "measurements" | "treatment" | "origin",
    value: string
  ) => {
    updateDraft({
      originReliability: field === "origin" ? value : draft.originReliability,
      informationReliability: {
        ...draft.informationReliability,
        [field]: value as InformationReliabilityType,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4DDD1] pb-5">
        <div>
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Step 6 of 7 · Treatment & Origin
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
            Treatment, Origin & Evidence Reliability
          </h1>
          <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
            Record thermal enhancement, geographic origin, supporting lab certificates, and data reliability levels.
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
            <AdditionalInformationSection
              treatmentStatus={draft.treatmentStatus}
              treatmentType={draft.treatmentType}
              originValue={draft.originValue}
              originReliability={draft.originReliability}
              recutPotential={draft.recutPotential}
              otherCharacteristics={draft.otherCharacteristics}
              informationReliability={draft.informationReliability}
              onTreatmentStatusChange={(val) => updateDraft({ treatmentStatus: val })}
              onTreatmentTypeChange={(val) => updateDraft({ treatmentType: val })}
              onOriginValueChange={(val) => updateDraft({ originValue: val })}
              onOriginReliabilityChange={(val) => updateDraft({ originReliability: val })}
              onRecutPotentialChange={(val) => updateDraft({ recutPotential: val })}
              onOtherCharacteristicsChange={(val) => updateDraft({ otherCharacteristics: val })}
              onInformationReliabilityChange={handleReliabilityChange}
            />

            <div className="pt-4">
              <InformationReliabilityCard
                measurementReliability={draft.informationReliability.measurements}
                treatmentReliability={draft.informationReliability.treatment}
                originReliability={draft.informationReliability.origin}
              />
            </div>
          </div>

          {/* Educational Visual Guide & Live Score (4 cols) */}
          <div className="lg:col-span-4 sticky top-20">
            <LiveScoreSidebar activeStep="all" />
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#E4DDD1]">
          <Link
            href="/evaluate/carat"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B4252] hover:bg-[#F4F0E8] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Carat</span>
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#183B74] shadow-xs transition cursor-pointer"
          >
            <span>Continue to Review & Save</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
