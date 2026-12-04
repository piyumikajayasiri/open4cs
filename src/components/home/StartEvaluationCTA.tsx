"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
  const [hasDraft, setHasDraft] = useState(false);
  const [draftVariety, setDraftVariety] = useState<string>("Gemstone");

  useEffect(() => {
    // Check authentication
    fetch("/api/auth/me")
      .then((res) => {
        setIsLoggedIn(res.ok);
      })
      .catch(() => {
        setIsLoggedIn(false);
      });

    // Check existing draft in sessionStorage
    try {
      const saved = sessionStorage.getItem("open4cs_evaluation_draft_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.caratWeight || parsed.hue || parsed.stoneId || parsed.variety)) {
          setHasDraft(true);
          if (parsed.variety) setDraftVariety(parsed.variety);
        }
      }
    } catch {
      // ignore
    }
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

  // Loading state placeholder with proper dimensions
  if (isLoggedIn === null) {
    return (
      <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${className}`}>
        <div className="h-12 w-48 rounded-xl bg-slate-200 animate-pulse"></div>
        <div className="h-12 w-40 rounded-xl bg-slate-100 animate-pulse"></div>
      </div>
    );
  }

  // Logged-out visitor
  if (!isLoggedIn) {
    if (variant === "banner") {
      return (
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 ${className}`}>
          <Link
            href="/login?callbackUrl=/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 font-bold text-white transition shadow-lg shadow-blue-600/30 text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-hidden"
          >
            Log in to start evaluation
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 px-6 py-4 font-semibold text-slate-200 transition text-sm sm:text-base"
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
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1530] px-6 py-3.5 font-semibold text-white hover:bg-slate-800 transition shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
        >
          Log in to start evaluation
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
        <a
          href="/sample-reports/sample-report-scenario-a.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 hover:bg-slate-50 transition"
        >
          View sample report
        </a>
      </div>
    );
  }

  // Logged-in user
  if (variant === "banner") {
    return (
      <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 ${className}`}>
        {hasDraft ? (
          <>
            <Link
              href="/evaluate/gemstone"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 font-bold text-white transition shadow-lg shadow-blue-600/30 text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-hidden"
            >
              Resume Draft ({draftVariety})
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={handleStartFresh}
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 px-6 py-4 font-semibold text-slate-200 transition text-sm sm:text-base cursor-pointer"
            >
              Start New Evaluation
            </button>
          </>
        ) : (
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 font-bold text-white transition shadow-lg shadow-blue-600/30 text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-hidden"
          >
            Launch Evaluation Flow
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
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
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white hover:bg-blue-700 transition shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
          >
            Resume Draft ({draftVariety})
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={handleStartFresh}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
          >
            Start Fresh Evaluation
          </button>
        </>
      ) : (
        <>
          <Link
            href="/evaluate/gemstone"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1530] px-6 py-3.5 font-semibold text-white hover:bg-slate-800 transition shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
          >
            Start evaluation
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <a
            href="/sample-reports/sample-report-scenario-a.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 hover:bg-slate-50 transition"
          >
            View sample report
          </a>
        </>
      )}
    </div>
  );
}
