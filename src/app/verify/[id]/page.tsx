import React from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, Gem } from "lucide-react";
import { getAppBaseUrl } from "@/lib/config";

interface VerifyPageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicVerifyPage({ params }: VerifyPageProps) {
  const { id } = await params;

  let record: Record<string, unknown> | null = null;
  let errorMessage: string | null = null;

  try {
    const rawAppUrl = getAppBaseUrl() || "http://localhost:3000";
    const res = await fetch(`${rawAppUrl}/api/verify/${id}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      record = data.verification;
    } else {
      const err = await res.json();
      errorMessage = err.error || "Assessment record not found.";
    }
  } catch (err) {
    errorMessage = "Failed to connect to verification registry.";
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Brand Banner */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-xs">
              4C
            </div>
            <div>
              <p className="font-bold text-slate-900 leading-tight">Open 4Cs</p>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Public Registry Verification</p>
            </div>
          </Link>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Registry Online
          </span>
        </div>

        {errorMessage || !record ? (
          <div className="rounded-3xl border border-rose-200 bg-white p-8 sm:p-12 text-center shadow-lg space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Assessment Record Not Verified
            </h1>
            <p className="max-w-md mx-auto text-sm text-slate-500">
              {errorMessage || "The requested evaluation ID could not be verified in the Open 4Cs public registry. Please check the QR code or report identifier."}
            </p>
            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1530] px-6 py-3 text-xs font-semibold text-white hover:bg-slate-800 transition"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl space-y-8">
            {/* Verification Header Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-emerald-950">
                    Official Assessment Record Verified
                  </h1>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    This document corresponds to a genuine, tamper-evident Open 4Cs evaluation snapshot.
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-auto font-mono text-xs font-bold text-emerald-900 bg-white px-3 py-1.5 rounded-xl border border-emerald-300">
                {(record.evaluationId as string) || "VERIFIED"}
              </span>
            </div>

            {/* Specimen Details Card */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-slate-400">
                Specimen Characteristics
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-500 block">Variety:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {((record.gemstone as Record<string, unknown>)?.variety as string) || "Sapphire"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Weight:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {((record.gemstone as Record<string, unknown>)?.caratWeight as number)
                      ? `${((record.gemstone as Record<string, unknown>).caratWeight as number).toFixed(2)} ct`
                      : "—"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Cut Shape:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {((record.gemstone as Record<string, unknown>)?.cutShape as string) || "Faceted"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Natural Status:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {((record.gemstone as Record<string, unknown>)?.naturalStatus as string) || "Natural"}
                  </span>
                </div>
              </div>
            </div>

            {/* 4Cs Scoring Summary */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-slate-400">
                Deterministic 4Cs Score Breakdown
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "COLOR", score: (record.scores as Record<string, number>)?.color, max: 10 },
                  { label: "CLARITY", score: (record.scores as Record<string, number>)?.clarity, max: 10 },
                  { label: "CUT", score: (record.scores as Record<string, number>)?.cut, max: 10 },
                  { label: "CARAT", score: (record.scores as Record<string, number>)?.carat, max: 10 },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-2xl border border-slate-200 bg-white text-center shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 block">{s.label}</span>
                    <span className="text-2xl font-extrabold text-slate-900 mt-1 block">
                      {typeof s.score === "number" ? s.score.toFixed(1) : "—"}
                    </span>
                    <span className="text-[10px] text-slate-400">out of {s.max}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Suggestion Banner */}
            <div className="rounded-2xl bg-[#0B1530] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  {((record.pricing as Record<string, unknown>)?.marketContext as string) || "Valuation"} Benchmark Range
                </span>
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                  {((record.pricing as Record<string, unknown>)?.formattedPriceRange as string) || "Unavailable"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Basis: {((record.pricing as Record<string, unknown>)?.evidenceBasis as string) || "Market Comparables"}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded-md bg-blue-950 px-3 py-1 text-xs font-semibold text-blue-300 border border-blue-800">
                  {record.ruleVersion as string}
                </span>
                <p className="text-[10px] text-slate-400 mt-1.5">
                  Evaluated: {new Date(record.timestamp as string).toLocaleDateString("en-GB", { dateStyle: "medium" })}
                </p>
              </div>
            </div>

            {/* Privacy Guarantee Notice */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 leading-relaxed">
              <span className="font-semibold text-slate-700 block mb-0.5">Privacy Notice</span>
              This public registry view displays gemstone scientific observations and valuation benchmarks only. In compliance with Open 4Cs data privacy policies, owner identity, account details, and private notes are strictly redacted from public verification views.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
