import React from "react";
import Link from "next/link";
import { ShieldCheck, AlertTriangle, Gem } from "lucide-react";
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
  } catch {
    errorMessage = "Failed to connect to verification registry.";
  }

  return (
    <main className="min-h-screen bg-[#FAF8F4] bg-atelier-grid py-12 px-4 sm:px-6 lg:px-8 text-[#121824]">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Archival Registry Header */}
        <div className="flex items-center justify-between border-b border-[#D6CEC0] pb-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5C271]/30 bg-[#0E1A2B] text-[#E5C271]">
              <Gem className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#0E1A2B] leading-none">Open 4Cs</p>
              <p className="text-[10px] uppercase font-semibold tracking-[0.18em] text-[#5B6474] mt-1">
                Public Registry Verification
              </p>
            </div>
          </Link>
          <span className="rounded-md bg-[#EBF6F1] px-3 py-1 text-xs font-semibold text-[#16654B] border border-[#16654B]/25">
            Registry Active
          </span>
        </div>

        {errorMessage || !record ? (
          <div className="rounded-2xl border border-[#8B1D3B]/30 bg-white p-8 sm:p-12 text-center shadow-md space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBECEF] text-[#8B1D3B]">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="font-display text-3xl font-bold text-[#0E1A2B]">
              Assessment Record Not Verified
            </h1>
            <p className="max-w-md mx-auto text-sm text-[#5B6474]">
              {errorMessage || "The requested evaluation ID could not be verified in the Open 4Cs public registry."}
            </p>
            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-3 text-xs font-semibold text-white hover:bg-[#183B74] transition"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-[#D6CEC0] bg-white p-6 sm:p-10 shadow-lg space-y-8">
            {/* Verification Seal Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#EBF6F1] border border-[#16654B]/25">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16654B] text-white shadow-xs shrink-0">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0E1A2B]">
                    Official Assessment Record Verified
                  </h1>
                  <p className="text-xs text-[#16654B] mt-0.5">
                    Matches an authentic, tamper-evident Open 4Cs evaluation snapshot.
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-auto font-mono-tabular text-xs font-bold text-[#0E1A2B] bg-white px-3.5 py-2 rounded-xl border border-[#16654B]/30">
                {(record.evaluationId as string) || "VERIFIED"}
              </span>
            </div>

            {/* Specimen Ledger */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B6474]">
                Specimen Characteristics
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#FAF8F4] border border-[#E4DDD1] text-xs">
                <div>
                  <span className="text-[#5B6474] block">Variety</span>
                  <span className="font-semibold text-[#0E1A2B] text-sm mt-0.5 block">
                    {((record.gemstone as Record<string, unknown>)?.variety as string) || "Sapphire"}
                  </span>
                </div>
                <div>
                  <span className="text-[#5B6474] block">Weight</span>
                  <span className="font-mono-tabular font-semibold text-[#0E1A2B] text-sm mt-0.5 block">
                    {((record.gemstone as Record<string, unknown>)?.caratWeight as number)
                      ? `${((record.gemstone as Record<string, unknown>).caratWeight as number).toFixed(2)} ct`
                      : "—"}
                  </span>
                </div>
                <div>
                  <span className="text-[#5B6474] block">Cut Shape</span>
                  <span className="font-semibold text-[#0E1A2B] text-sm mt-0.5 block">
                    {((record.gemstone as Record<string, unknown>)?.cutShape as string) || "Faceted"}
                  </span>
                </div>
                <div>
                  <span className="text-[#5B6474] block">Natural Status</span>
                  <span className="font-semibold text-[#0E1A2B] text-sm mt-0.5 block">
                    {((record.gemstone as Record<string, unknown>)?.naturalStatus as string) || "Natural"}
                  </span>
                </div>
              </div>
            </div>

            {/* 4Cs Scores */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#5B6474]">
                Deterministic 4Cs Score Breakdown
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "COLOR", score: (record.scores as Record<string, number>)?.color, max: 10 },
                  { label: "CLARITY", score: (record.scores as Record<string, number>)?.clarity, max: 10 },
                  { label: "CUT", score: (record.scores as Record<string, number>)?.cut, max: 10 },
                  { label: "CARAT", score: (record.scores as Record<string, number>)?.carat, max: 10 },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-2xl border border-[#E4DDD1] bg-white text-center">
                    <span className="text-[10px] font-bold tracking-wider text-[#5B6474] block">{s.label}</span>
                    <span className="font-mono-tabular text-2xl font-bold text-[#0E1A2B] mt-1 block">
                      {typeof s.score === "number" ? s.score.toFixed(1) : "—"}
                    </span>
                    <span className="text-[10px] text-[#8D99AC]">out of {s.max}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Price Banner */}
            <div className="rounded-2xl bg-[#0E1A2B] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#E5C271] block">
                  {((record.pricing as Record<string, unknown>)?.marketContext as string) || "Valuation"} Benchmark Range
                </span>
                <p className="font-mono-tabular text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                  {((record.pricing as Record<string, unknown>)?.formattedPriceRange as string) || "Unavailable"}
                </p>
                <p className="text-xs text-[#C5CEDB] mt-1">
                  Basis: {((record.pricing as Record<string, unknown>)?.evidenceBasis as string) || "Market Comparables"}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded-md bg-[#13233A] px-3 py-1 font-mono-tabular text-xs font-semibold text-[#E5C271] border border-[#E5C271]/30">
                  {record.ruleVersion as string}
                </span>
                <p className="text-[10px] text-[#9AA6B8] mt-1.5">
                  Evaluated: {new Date(record.timestamp as string).toLocaleDateString("en-GB", { dateStyle: "medium" })}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E4DDD1] text-xs text-[#5B6474] leading-relaxed">
              <span className="font-semibold text-[#0E1A2B] block mb-0.5">Privacy Notice</span>
              This public registry view displays gemstone observations and valuation benchmarks only. Owner identity, account details, and private notes are redacted.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
