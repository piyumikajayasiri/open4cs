"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

interface StartEvaluationCTAProps {
  variant?: "hero" | "banner";
  className?: string;
}

export default function StartEvaluationCTA({
  variant = "hero",
  className = "",
}: StartEvaluationCTAProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [draftState] = useState(() => {
    if (typeof window === "undefined") return { hasDraft: false, draftVariety: "Gemstone" };
    try {
      const saved = sessionStorage.getItem("open4cs_evaluation_draft_v1");
      if (!saved) return { hasDraft: false, draftVariety: "Gemstone" };
      const parsed = JSON.parse(saved) as { caratWeight?: unknown; hue?: unknown; stoneId?: unknown; variety?: unknown };
      if (parsed && (parsed.caratWeight || parsed.hue || parsed.stoneId || parsed.variety)) {
        return {
          hasDraft: true,
          draftVariety: typeof parsed.variety === "string" ? parsed.variety : "Gemstone",
        };
      }
    } catch {
      // ignore storage access issues
    }
    return { hasDraft: false, draftVariety: "Gemstone" };
  });
  const { hasDraft, draftVariety } = draftState;

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        setIsLoggedIn(res.ok);
      })
      .catch(() => {
        setIsLoggedIn(false);
      });
  }, []);

  const handleStartFresh = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      sessionStorage.removeItem("open4cs_evaluation_draft_v1");
    } catch {
      // ignore
    }
    router.push("/evaluate/gemstone");
  };

  if (isLoggedIn === null) {
    return (
      <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${className}`}>
        <div className="h-12 w-48 rounded-xl bg-white/10 animate-pulse" />
        <div className="h-12 w-40 rounded-xl bg-white/5 animate-pulse" />
      </div>
    );
  }

  if (!isLoggedIn) {
    if (variant === "banner") {
      return (
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 ${className}`}>
          <Link
            href="/login?callbackUrl=/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-7 py-3.5 font-bold text-[#0E1A2B] transition shadow-md text-sm sm:text-base focus:outline-hidden focus:ring-2 focus:ring-[#E5C271]"
          >
            <span>Log in to start evaluation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 px-6 py-3.5 font-semibold text-white transition text-sm sm:text-base"
          >
            Create free account
          </Link>
        </div>
      );
    }

    return (
      <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${className}`}>
        <Link
          href="/login?callbackUrl=/evaluate/gemstone"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-6 py-3.5 text-sm font-bold text-[#0E1A2B] transition shadow-sm focus:outline-hidden focus:ring-2 focus:ring-[#E5C271]"
        >
          <span>Log in to start evaluation</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="/sample-reports/sample-report-scenario-a.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition"
        >
          View sample report
        </a>
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 ${className}`}>
        {hasDraft ? (
          <>
            <Link
              href="/evaluate/gemstone"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-7 py-3.5 font-bold text-[#0E1A2B] transition shadow-md text-sm sm:text-base"
            >
              <span>Resume Draft ({draftVariety})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleStartFresh}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 px-6 py-3.5 font-semibold text-white transition text-sm sm:text-base cursor-pointer"
            >
              Start New Evaluation
            </button>
          </>
        ) : (
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-7 py-3.5 font-bold text-[#0E1A2B] transition shadow-md text-sm sm:text-base"
          >
            <span>Launch Evaluation Flow</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${className}`}>
      {hasDraft ? (
        <>
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-6 py-3.5 text-sm font-bold text-[#0E1A2B] transition shadow-sm"
          >
            <span>Resume Draft ({draftVariety})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={handleStartFresh}
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition cursor-pointer"
          >
            Start Fresh Evaluation
          </button>
        </>
      ) : (
        <>
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-6 py-3.5 text-sm font-bold text-[#0E1A2B] transition shadow-sm"
          >
            <span>Start evaluation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="/sample-reports/sample-report-scenario-a.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition"
          >
            View sample report
          </a>
        </>
      )}
    </div>
  );
}
