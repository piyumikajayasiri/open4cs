"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import EvaluationComparison from "@/components/gemstone/EvaluationComparison";
import PortalSidebar from "@/components/layout/PortalSidebar";

type UserProfile = {
  id: string;
  name: string;
  email: string;
  category: string;
  role: "USER" | "CAGS_ADMIN";
};

type EvaluationItem = {
  _id: string;
  gemstoneId?: { variety?: string; caratWeight?: number; [key: string]: unknown } | null;
  ruleVersion?: string;
  status?: string;
  createdAt?: string;
  result?: {
    overall4C?: { score: number | null };
    color?: { score: number | null };
    clarity?: { score: number | null };
    cut?: { score: number | null };
    carat?: { score: number | null };
  };
  priceSuggestion?: {
    status?: string;
    currency?: string | null;
    suggestedPrice?: number | null;
    minimumPrice?: number | null;
    maximumPrice?: number | null;
    formattedPriceRange?: string | null;
  };
};

type AdminMetrics = {
  varietiesCount: number;
  referencesCount: number;
  pendingReferencesCount: number;
  usersCount: number;
  auditLogsCount: number;
  activeRuleset: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [evaluations, setEvaluations] = useState<EvaluationItem[]>([]);
  const [adminMetrics, setAdminMetrics] = useState<AdminMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [comparingIds, setComparingIds] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        setError("");

        const userRes = await fetch("/api/auth/me");
        if (!userRes.ok) {
          router.push("/login");
          return;
        }

        const userData = await userRes.json();
        setUser(userData.user);

        const evalRes = await fetch("/api/evaluations");
        if (evalRes.ok) {
          const evalData = await evalRes.json();
          setEvaluations(Array.isArray(evalData) ? evalData : []);
        }

        if (userData.user?.role === "CAGS_ADMIN") {
          const statusRes = await fetch("/api/admin/status");
          if (statusRes.ok) {
            const statusData = await statusRes.json();
            if (statusData.metrics) {
              setAdminMetrics(statusData.metrics);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load dashboard:", err);
        setError("Unable to load user dashboard.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, [router]);

  function handleDownloadReport(id: string) {
    window.open(`/api/evaluations/${id}/report`, "_blank");
  }

  function toggleCompare(id: string) {
    if (comparingIds.includes(id)) {
      setComparingIds(comparingIds.filter((item) => item !== id));
    } else {
      if (comparingIds.length >= 3) {
        alert("You can compare up to 3 evaluations at a time.");
        return;
      }
      setComparingIds([...comparingIds, id]);
    }
  }

  const displayEvaluations = evaluations;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#183B74] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold text-[#475162]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col md:flex-row font-sans text-[#121824]">
      <PortalSidebar activeItem="dashboard" />

      {/* ================= MAIN CONTENT AREA ================= */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8 min-w-0">
        {/* Header & Greetings */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E4DDD1] pb-6">
          <div>
            <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#183B74]">
              Evaluator Workbench
            </span>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-[#0E1A2B] tracking-tight mt-1">
              Welcome, {user?.name?.split(" ")[0] || "Evaluator"}
            </h1>
            <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
              Rule version 4.2 active · Saved gemstone evaluations &amp; benchmark history
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("history")}
              className="border border-[#D6CEC0] bg-white hover:bg-[#F4F0E8] text-[#3B4252] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer"
            >
              <svg className="w-4 h-4 text-[#5B6474]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>History</span>
            </button>

            <Link
              href="/evaluate/gemstone"
              className="bg-[#0E1A2B] hover:bg-[#183B74] text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition"
            >
              <svg className="w-4 h-4 text-[#E5C271]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>New Evaluation</span>
            </Link>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* ================= COMPARING VIEW OVERLAY ================= */}
        {isComparing ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Compare Gemstone Evaluations</h2>
              <button
                onClick={() => setIsComparing(false)}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Back to Dashboard
              </button>
            </div>
            <EvaluationComparison
              evaluations={evaluations.map((e) => ({
                _id: e._id,
                variety: typeof e.gemstoneId === "object" ? e.gemstoneId?.variety || "Corundum" : "Ceylon Blue Sapphire",
                caratWeight: `${typeof e.gemstoneId === "object" ? e.gemstoneId?.caratWeight || 1.5 : 1.5} ct`,
                overallScore: e.result?.overall4C?.score || 8.0,
                colorScore: e.result?.color?.score || 8.2,
                clarityScore: e.result?.clarity?.score || 7.9,
                cutScore: e.result?.cut?.score || 8.1,
                caratScore: e.result?.carat?.score || 8.0,
                treatmentStatus: "Heated",
                originValue: "Sri Lanka",
                suggestedPriceText:
                  e.priceSuggestion?.formattedPriceRange ||
                  ((e.priceSuggestion as unknown as { priceRangeLkr?: { minimum: number; maximum: number } })?.priceRangeLkr
                    ? `LKR ${(((e.priceSuggestion as unknown as { priceRangeLkr: { minimum: number } }).priceRangeLkr.minimum) / 1000).toFixed(0)}K – ${(((e.priceSuggestion as unknown as { priceRangeLkr: { maximum: number } }).priceRangeLkr.maximum) / 1000).toFixed(0)}K`
                    : "LKR 1.5M"),
                priceRangeText:
                  e.priceSuggestion?.formattedPriceRange ||
                  ((e.priceSuggestion as unknown as { priceRangeLkr?: { minimum: number; maximum: number } })?.priceRangeLkr
                    ? `LKR ${(((e.priceSuggestion as unknown as { priceRangeLkr: { minimum: number } }).priceRangeLkr.minimum) / 1000).toFixed(0)}K – ${(((e.priceSuggestion as unknown as { priceRangeLkr: { maximum: number } }).priceRangeLkr.maximum) / 1000).toFixed(0)}K`
                    : "LKR 1.4M – 1.6M"),
                measurementReliability: "High",
                treatmentReliability: "Medium",
                originReliability: "High",
                createdAt: e.createdAt || new Date().toISOString(),
              }))}
            />
          </div>
        ) : (
          <>
            {user?.role === "CAGS_ADMIN" && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-2xl p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-500/30 text-blue-200 border border-blue-400/30 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                        CAGS Pricing Administration
                      </span>
                      <span className="text-xs text-blue-300">Market Reference Registry</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1">
                      Manage Evidence Comparables &amp; Market Research
                    </h3>
                    <p className="text-xs text-blue-200/80 mt-0.5 max-w-xl">
                      Add completed sales, review pending lots, import research parcels via CSV/JSON, and audit B2B price comparables.
                    </p>
                  </div>
                  <Link
                    href="/admin/reference-gemstones"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition shrink-0 self-start sm:self-auto"
                  >
                    <span>Open Reference Register &rarr;</span>
                  </Link>
                </div>

                {adminMetrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link href="/admin/gemstones" className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 transition">
                      <div className="text-2xl font-extrabold text-slate-900">{adminMetrics.varietiesCount}</div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">Supported Varieties</div>
                      <span className="text-[11px] font-semibold text-blue-600 mt-1.5 inline-block">Gemstone Catalogue →</span>
                    </Link>

                    <Link href="/admin/reference-gemstones" className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 transition">
                      <div className="text-2xl font-extrabold text-slate-900">{adminMetrics.referencesCount}</div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">Reference Gemstones</div>
                      <span className="text-[11px] font-medium text-amber-600 mt-1.5 inline-block">{adminMetrics.pendingReferencesCount} pending verification →</span>
                    </Link>

                    <Link href="/admin/users" className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 transition">
                      <div className="text-2xl font-extrabold text-slate-900">{adminMetrics.usersCount}</div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">Registered Accounts</div>
                      <span className="text-[11px] font-semibold text-blue-600 mt-1.5 inline-block">Users &amp; Access →</span>
                    </Link>

                    <Link href="/admin/evaluation-rules" className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 transition">
                      <div className="text-2xl font-extrabold text-slate-900">4C</div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">35/25/20/20 Weighting</div>
                      <span className="text-[11px] font-semibold text-emerald-700 mt-1.5 inline-block">Rules &amp; Versions →</span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* ================= 3 METRICS CARDS ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Card 1 */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Total Evaluations</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-2xl font-bold text-slate-900">
                      {evaluations.length}
                    </span>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Live
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Saved Evaluations</p>
                  <div className="mt-2">
                    <span className="text-2xl font-bold text-slate-900">{evaluations.length}</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Stored in database</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">History Center</p>
                  <div className="mt-2">
                    <Link href="/history" className="text-xs font-bold text-blue-600 hover:underline">
                      View All ({evaluations.length}) →
                    </Link>
                    <p className="text-[11px] text-slate-400 mt-0.5">PDF & report export</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>

            </div>

            {/* ================= MAIN CONTENT GRID ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Recent Evaluations Table */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-extrabold tracking-wider text-slate-800 uppercase">
                    RECENT EVALUATIONS
                  </h2>
                  <button
                    onClick={() => setActiveTab("evaluations")}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View all
                  </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        <th className="py-3 px-2">EVALUATION</th>
                        <th className="py-3 px-2">VARIETY</th>
                        <th className="py-3 px-2">OVERALL</th>
                        <th className="py-3 px-2">SUGGESTED RANGE</th>
                        <th className="py-3 px-2">DATE</th>
                        <th className="py-3 px-2 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {displayEvaluations.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-10 text-center">
                            <p className="text-xs font-semibold text-[#0E1A2B]">
                              No evaluations recorded yet
                            </p>
                            <p className="mt-1 text-xs text-[#5B6474]">
                              Start your first natural Ceylon corundum assessment to generate scores and price guidance.
                            </p>
                            <Link
                              href="/evaluate/gemstone"
                              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] hover:bg-[#183B74] px-4 py-2 text-xs font-semibold text-white transition"
                            >
                              <span>Start New Evaluation</span>
                            </Link>
                          </td>
                        </tr>
                      ) : (
                        displayEvaluations.map((item) => {
                        const evalId = item._id.startsWith("EV-") ? item._id : `EV-2026-${item._id.slice(-4)}`;
                        const variety =
                          typeof item.gemstoneId === "object"
                            ? item.gemstoneId?.variety ?? "Corundum"
                            : "Ceylon Blue Sapphire";
                        const score = item.result?.overall4C?.score;
                        const isDraft = item.status === "DRAFT" || score === null;
                        
                        let scoreBadgeClass = "bg-emerald-50 text-emerald-700 border-emerald-100";
                        let scoreLabel = score ? `${score.toFixed(1)} ${score >= 8 ? "Excellent" : score >= 7.5 ? "Very Good" : "Good"}` : "Draft";
                        if (isDraft) {
                          scoreBadgeClass = "bg-slate-100 text-slate-500 border-slate-200";
                          scoreLabel = "Draft";
                        }

                        const dateStr = item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                          : "Sep 24";

                        const psObj = item.priceSuggestion as unknown as { priceRangeLkr?: { minimum: number; maximum: number }; priceRange?: { minimum: number; maximum: number } };
                        const priceRange = psObj?.priceRangeLkr || psObj?.priceRange;
                        const priceStr = item.priceSuggestion?.formattedPriceRange || (priceRange?.minimum && priceRange?.maximum
                          ? `LKR ${(priceRange.minimum / 1000).toFixed(0)}K – ${(priceRange.maximum / 1000).toFixed(0)}K`
                          : "—");

                        return (
                          <tr key={item._id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-2 font-bold text-blue-600 whitespace-nowrap">
                              {evalId}
                            </td>
                            <td className="py-3.5 px-2 font-medium text-slate-700 whitespace-nowrap">
                              {variety}
                            </td>
                            <td className="py-3.5 px-2 whitespace-nowrap">
                              <span className={`inline-block whitespace-nowrap border px-2.5 py-1 rounded-md font-bold text-[11px] ${scoreBadgeClass}`}>
                                {scoreLabel}
                              </span>
                            </td>
                            <td className="py-3.5 px-2 font-semibold text-slate-900 whitespace-nowrap">
                              {priceStr}
                            </td>
                            <td className="py-3.5 px-2 text-slate-400 whitespace-nowrap">
                              {dateStr}
                            </td>
                            <td className="py-3.5 px-2 text-right whitespace-nowrap">
                              <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => router.push(`/evaluations/${item._id}`)}
                                  className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                                  title="View details"
                                >
                                  👁️
                                </button>
                                <button
                                  type="button"
                                  onClick={() => router.push(`/compare?ids=${item._id}`)}
                                  className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                                  title="Compare"
                                >
                                  📊
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDownloadReport(item._id)}
                                  className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition cursor-pointer"
                                  title="Download PDF Report"
                                >
                                  📥
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Recent Activity */}
              <div className="lg:col-span-4 space-y-6">

                {/* Recent Activity Card (Derived strictly from real loaded evaluations) */}
                <div className="bg-white rounded-2xl border border-[#E4DDD1] p-5 shadow-xs space-y-4">
                  <h3 className="text-[10px] font-extrabold tracking-wider text-[#0E1A2B] uppercase">
                    RECENT ACTIVITY
                  </h3>

                  {evaluations.length === 0 ? (
                    <p className="text-xs text-[#5B6474] leading-relaxed">
                      Your saved appraisal events and completed benchmark records will appear here after your first evaluation.
                    </p>
                  ) : (
                    <div className="space-y-3.5 text-xs">
                      {evaluations.slice(0, 3).map((ev) => {
                        const evalCode = `EV-${ev._id.slice(-6).toUpperCase()}`;
                        const variety =
                          typeof ev.gemstoneId === "object"
                            ? ev.gemstoneId?.variety ?? "Corundum"
                            : "Corundum";
                        const evDate = ev.createdAt
                          ? new Date(ev.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })
                          : "Recent";
                        return (
                          <div key={ev._id} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-[#EBF6F1] text-[#16654B] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                              ✓
                            </div>
                            <div>
                              <p className="font-semibold text-[#0E1A2B]">
                                {evalCode} · {variety}
                              </p>
                              <p className="text-[10px] text-[#5B6474] mt-0.5">{evDate}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* ================= AMBER DISCLAIMER BANNER ================= */}
            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 text-xs font-medium text-[#92400E] flex items-center gap-3">
              <svg className="w-4 h-4 text-[#D97706] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>
                Suggested B2B Market Price Range only — not an official valuation, certification, or guaranteed selling price.
              </span>
            </div>
          </>
        )}

      </main>
    </div>
  );
}
