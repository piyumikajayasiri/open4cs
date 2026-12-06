"use client";

import React from "react";
import { ShadcnSelect } from "@/components/ui/select";

type AdditionalInformationSectionProps = {
  treatmentStatus: string;
  treatmentType: string;
  originValue: string;
  originReliability: string;
  recutPotential?: string;
  otherCharacteristics?: string;
  informationReliability: {
    measurements: string;
    treatment: string;
    origin: string;
  };
  onTreatmentStatusChange: (value: string) => void;
  onTreatmentTypeChange: (value: string) => void;
  onOriginValueChange: (value: string) => void;
  onOriginReliabilityChange: (value: string) => void;
  onRecutPotentialChange?: (value: string) => void;
  onOtherCharacteristicsChange?: (value: string) => void;
  onInformationReliabilityChange: (
    field: "measurements" | "treatment" | "origin",
    value: string
  ) => void;
};

export default function AdditionalInformationSection({
  treatmentStatus,
  originValue,
  originReliability,
  recutPotential = "Not recommended — good spread",
  otherCharacteristics = "No colour zoning · No window",
  informationReliability,
  onTreatmentStatusChange,
  onOriginValueChange,
  onOriginReliabilityChange,
  onRecutPotentialChange,
  onOtherCharacteristicsChange,
  onInformationReliabilityChange,
}: AdditionalInformationSectionProps) {
  const currentTreatment = treatmentStatus || "Unknown";
  const currentOrigin = originValue || "Unknown";
  const treatmentVerification = informationReliability?.treatment || "Unverified";
  const originVerification = originReliability || informationReliability?.origin || "Unverified";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Main Form Container (2 cols on large screen) */}
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">
              Treatment Enhancement &amp; Geographic Provenance
            </h2>
            <span className="text-xs font-medium text-slate-500">
              Step 6 of 7
            </span>
          </div>

          {/* 2x3 Grid of Select Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 1. Treatment Status */}
            <div>
              <label
                htmlFor="treatment-status-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Treatment Status
              </label>
              <ShadcnSelect
                id="treatment-status-select"
                value={currentTreatment}
                onValueChange={onTreatmentStatusChange}
                options={[
                  "Unknown",
                  "Untreated / Natural",
                  "Heated (H) — mild",
                  "Heated (Standard)",
                  "Beryllium Treated",
                  "Glass Filled",
                ]}
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Unknown allows 4C scoring; verified unheated stones earn market premium.
              </p>
            </div>

            {/* 2. Treatment Verification */}
            <div>
              <label
                htmlFor="treatment-verification-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Treatment Verification / Evidence
              </label>
              <ShadcnSelect
                id="treatment-verification-select"
                value={treatmentVerification}
                onValueChange={(val) =>
                  onInformationReliabilityChange("treatment", val)
                }
                options={[
                  "Unverified",
                  "Laboratory Verified",
                  "Seller Provided",
                  "User Observed",
                ]}
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Supporting laboratory report required for laboratory verified status.
              </p>
            </div>

            {/* 3. Origin */}
            <div>
              <label
                htmlFor="origin-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Geographic Origin
              </label>
              <ShadcnSelect
                id="origin-select"
                value={currentOrigin}
                onValueChange={onOriginValueChange}
                options={[
                  "Unknown",
                  "Sri Lanka (Ceylon)",
                  "Madagascar",
                  "Myanmar (Burma)",
                  "Kashmir",
                  "Other",
                ]}
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Primary model optimized for Sri Lankan (Ceylon) corundum varieties.
              </p>
            </div>

            {/* 4. Origin Verification */}
            <div>
              <label
                htmlFor="origin-verification-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Origin Verification / Evidence
              </label>
              <ShadcnSelect
                id="origin-verification-select"
                value={originVerification}
                onValueChange={(val) => {
                  onInformationReliabilityChange("origin", val);
                  if (onOriginReliabilityChange) onOriginReliabilityChange(val);
                }}
                options={[
                  "Unverified",
                  "Laboratory Verified",
                  "Seller Provided",
                  "User Observed",
                ]}
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Seller declarations alone do not upgrade origin reliability to High.
              </p>
            </div>

            {/* 5. Recut Potential */}
            <div>
              <label
                htmlFor="recut-potential-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Recut Potential
              </label>
              <ShadcnSelect
                id="recut-potential-select"
                value={recutPotential}
                onValueChange={(val) => {
                  if (onRecutPotentialChange) onRecutPotentialChange(val);
                }}
                options={[
                  {
                    value: "Not recommended — good spread",
                    label: "Not recommended — good spread",
                    triggerLabel: "Not recommended",
                  },
                  "Recut recommended — improve symmetry",
                  "Minor pavilion touchup",
                  "Window closure possible",
                ]}
              />
            </div>

            {/* 6. Other Characteristics */}
            <div>
              <label
                htmlFor="other-characteristics-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Other Characteristics
              </label>
              <ShadcnSelect
                id="other-characteristics-select"
                value={otherCharacteristics}
                onValueChange={(val) => {
                  if (onOtherCharacteristicsChange) onOtherCharacteristicsChange(val);
                }}
                options={[
                  {
                    value: "No colour zoning · No window",
                    label: "No colour zoning · No window",
                    triggerLabel: "No colour zoning",
                  },
                  "Slight colour banding",
                  "Moderate extinction",
                  "Slight windowing",
                ]}
              />
            </div>
          </div>
        </div>

        {/* Informational Guidance Alert */}
        <div className="rounded-2xl border border-blue-100 bg-[#F4F8FF] p-5 shadow-xs flex items-start gap-3">
          <div className="w-5 h-5 rounded-full border border-blue-400 bg-white flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
            <span className="text-xs font-bold">i</span>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <p className="font-semibold text-slate-900">
              Reliability shapes the valuation confidence interval
            </p>
            <p className="leading-relaxed text-slate-600">
              Laboratory-verified origins and unheated treatments receive tighter pricing spreads. Self-reported or unverified stones trigger automatic verification warnings on appraisal sheets and PDF reports.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Live Context Card (1 col on large screen) */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
            Selected Enhancements Summary
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-slate-50">
              <span className="text-slate-600">Treatment:</span>
              <span className="font-semibold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                {currentTreatment}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-50">
              <span className="text-slate-600">Treatment verified:</span>
              <span className="font-semibold text-slate-900">
                {treatmentVerification}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-50">
              <span className="text-slate-600">Geographic Origin:</span>
              <span className="font-semibold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                {currentOrigin}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-600">Origin verified:</span>
              <span className="font-semibold text-slate-900">
                {originVerification}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
