"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EvaluationDraftProvider } from "@/context/EvaluationDraftContext";

const EVALUATION_STEPS = [
  { path: "/evaluate/gemstone", label: "Gemstone", stepNum: 1 },
  { path: "/evaluate/color", label: "Color", stepNum: 2 },
  { path: "/evaluate/clarity", label: "Clarity", stepNum: 3 },
  { path: "/evaluate/cut", label: "Cut", stepNum: 4 },
  { path: "/evaluate/carat", label: "Carat", stepNum: 5 },
  { path: "/evaluate/additional", label: "Treatment & Origin", stepNum: 6 },
  { path: "/evaluate/review", label: "Review", stepNum: 7 },
];

function EvaluationHeader() {
  const pathname = usePathname();

  const currentStep =
    EVALUATION_STEPS.find((s) => pathname?.startsWith(s.path)) ||
    EVALUATION_STEPS[0];

  return (
    <div className="border-b border-[#E4DDD1] bg-white/95 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        {/* Left: Brand & Flow Name */}
        <div className="flex items-center justify-between md:justify-start gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-[#5B6474] hover:text-[#0E1A2B] text-xs font-semibold transition shrink-0"
            >
              <span>←</span>
              <span className="hidden xs:inline sm:inline">Exit</span>
              <span className="hidden sm:inline">to Dashboard</span>
            </Link>
            <span className="text-[#D6CEC0]">|</span>
            <span className="font-display text-sm font-bold text-[#0E1A2B] truncate">
              Open 4Cs Studio
            </span>
          </div>
          <span className="font-mono-tabular text-[10px] sm:text-[11px] font-medium text-[#183B74] bg-[#EDF2FA] px-2 py-0.5 rounded shrink-0">
            Rule v4.2
          </span>
        </div>

        {/* Center / Right: Progress Steps */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between md:justify-end gap-1 sm:gap-1.5">
            {EVALUATION_STEPS.map((step) => {
              const isActive = pathname?.startsWith(step.path);
              const isCompleted = currentStep.stepNum > step.stepNum;

              return (
                <Link
                  key={step.path}
                  href={step.path}
                  title={step.label}
                  className={`flex items-center justify-center sm:justify-start gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold transition flex-1 sm:flex-initial ${
                    isActive
                      ? "bg-[#0E1A2B] text-white shadow-2xs"
                      : isCompleted
                      ? "text-[#16654B] bg-[#EBF6F1] hover:bg-[#DCF0E6]"
                      : "text-[#5B6474] hover:text-[#0E1A2B] hover:bg-[#F4F0E8]"
                  }`}
                >
                  <span
                    className={`w-5 h-5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isActive
                        ? "bg-[#E5C271] text-[#0E1A2B]"
                        : isCompleted
                        ? "bg-[#16654B] text-white"
                        : "bg-[#E4DDD1] text-[#475162]"
                    }`}
                  >
                    {isCompleted ? "✓" : step.stepNum}
                  </span>
                  <span className="hidden md:inline whitespace-nowrap">{step.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="md:hidden flex items-center justify-between text-[11px] px-0.5">
            <span className="font-bold text-[#0E1A2B]">
              Step {currentStep.stepNum} of {EVALUATION_STEPS.length}: {currentStep.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EvaluateLayout({ children }: { children: ReactNode }) {
  return (
    <EvaluationDraftProvider>
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col font-sans text-[#121824]">
        <EvaluationHeader />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </EvaluationDraftProvider>
  );
}
