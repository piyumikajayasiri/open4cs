"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

type EvaluationStatementViewProps = {
  stoneId?: string;
  variety?: string;
  caratWeight?: number;
  overallScore?: number;
  overallScoreLabel?: string;
  suggestedPriceMin?: string;
  suggestedPriceMax?: string;
  comparablesCount?: number;
  similarityRange?: string;
  onDownloadPdf?: () => void;
  onStartNew?: () => void;
  onSave?: () => void;
  onCompare?: () => void;
};

export default function EvaluationStatementView({
  overallScore = 8.2,
  overallScoreLabel = "Excellent",
  suggestedPriceMin = "1.42M",
  suggestedPriceMax = "1.68M",
  comparablesCount = 7,
  similarityRange = "84-93%",
  onDownloadPdf,
  onStartNew,
  onSave,
  onCompare,
}: EvaluationStatementViewProps) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);

  const handleDownload = () => {
    if (onDownloadPdf) {
      onDownloadPdf();
    } else {
      window.print();
    }
  };

  const handleStartNew = () => {
    if (onStartNew) {
      onStartNew();
    } else {
      router.push("/evaluate/gemstone");
    }
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
    if (onSave) {
      onSave();
    }
  };

  const handleCompare = () => {
    if (onCompare) {
      onCompare();
    } else {
      router.push("/compare");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your Evaluation Summary
        </h1>

        {/* Top-Right Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 flex items-center gap-1.5 shadow-2xs transition whitespace-nowrap"
          >
            <svg className="w-3.5 h-3.5 stroke-current shrink-0" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </button>

          <button
            type="button"
            onClick={handleStartNew}
            className="rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
          >
            <span className="text-sm leading-none font-normal">+</span>
            Start New
          </button>
        </div>
      </div>

      {/* Final Result Summary & Key Strengths */}
      <div className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
          Final result summary
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Metric Summary Cards & Action Buttons (8 cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-3.5">
            {/* 3 Metric Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Card 1: Overall */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  OVERALL
                </span>
                <p className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                  {overallScore.toFixed(1)} {overallScoreLabel}
                </p>
              </div>

              {/* Card 2: Suggested Range */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  SUGGESTED RANGE
                </span>
                <p className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                  LKR {suggestedPriceMin} – {suggestedPriceMax}
                </p>
              </div>

              {/* Card 3: Comparables */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  COMPARABLES
                </span>
                <p className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                  {comparablesCount} stones · {similarityRange}
                </p>
              </div>
            </div>

            {/* Row of 3 Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={handleSave}
                className={`rounded-xl text-xs font-bold py-3 text-center transition shadow-2xs ${
                  isSaved
                    ? "bg-emerald-600 text-white"
                    : "bg-[#1E293B] hover:bg-[#0F172A] text-white"
                }`}
              >
                {isSaved ? "✓ Saved!" : "Save Evaluation"}
              </button>

              <button
                type="button"
                onClick={handleCompare}
                className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold py-3 text-center transition shadow-2xs"
              >
                Compare
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold py-3 text-center transition shadow-2xs"
              >
                Download PDF
              </button>
            </div>
          </div>

          {/* Right Column: Key Strengths & Concerns (4 cols) */}
          <div className="lg:col-span-4 flex">
            <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3.5">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                Key strengths &amp; concerns
              </h4>

              <div className="space-y-3">
                {/* Strength Item */}
                <div className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">
                    ✓
                  </span>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    Vivid saturation · eye-clean · excellent polish
                  </p>
                </div>

                {/* Concern / Watch Item */}
                <div className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">
                    !
                  </span>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    Origin unverified · depth 72.1% watch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal / Advisory Disclaimer */}
      <div className="rounded-2xl border border-[#F6E7C4] bg-[#FEF9EE] p-5 shadow-2xs flex items-start gap-3">
        <span className="text-base text-amber-600 flex-shrink-0 mt-0.5">⚠️</span>
        <p className="text-xs text-amber-900/90 leading-relaxed font-normal">
          This system provides an estimated B2B price suggestion based on the information provided, predefined evaluation and pricing rules, comparable gemstone data, and available reference information. It is not a professional laboratory valuation, gemstone certification, authentication, legally binding valuation, or guaranteed selling price.
        </p>
      </div>
    </div>
  );
}
