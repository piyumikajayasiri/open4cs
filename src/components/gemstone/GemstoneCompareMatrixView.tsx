"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Scale, Search, X } from "lucide-react";
import { ShadcnSelect } from "@/components/ui/select";

export type GemstoneCompareItem = {
  id: string;
  rawId?: string;
  customStoneId?: string;
  variety: string;
  carat: string;
  caratScore?: string;
  dimensions?: string;
  origin: string;
  color: string;
  colorSimilarity: string;
  clarity: string;
  cut: string;
  treatment: string;
  isTreatmentBold?: boolean;
  overallEvaluation: string;
  suggestedRange: string;
  informationReliability: string;
};

const DEFAULT_STONES: GemstoneCompareItem[] = [
  {
    id: "EV-2026-0847",
    variety: "Ceylon Blue Sapphire",
    carat: "2.45 ct",
    dimensions: "8.20 × 6.80 × 4.90 mm",
    origin: "Sri Lanka (unverified)",
    color: "8.6 Vivid Blue",
    colorSimilarity: "91%",
    clarity: "7.9 Eye-clean",
    cut: "8.1 Well cut",
    treatment: "Heated",
    isTreatmentBold: false,
    overallEvaluation: "8.2 Excellent",
    suggestedRange: "LKR 1.42M – 1.68M",
    informationReliability: "Mixed — verify origin",
  },
  {
    id: "EV-2026-0841",
    variety: "Padparadscha",
    carat: "1.87 ct",
    dimensions: "7.60 × 6.00 × 3.80 mm",
    origin: "Sri Lanka (lab-verified)",
    color: "8.9 Lotus blend",
    colorSimilarity: "88%",
    clarity: "8.2 Eye-clean",
    cut: "7.8 Good",
    treatment: "Unheated",
    isTreatmentBold: true,
    overallEvaluation: "8.4 Excellent",
    suggestedRange: "LKR 2.05M – 2.40M",
    informationReliability: "High — lab-verified",
  },
  {
    id: "EV-2026-0832",
    variety: "Yellow Sapphire",
    carat: "3.10 ct",
    dimensions: "8.80 × 7.10 × 5.20 mm",
    origin: "Sri Lanka (seller)",
    color: "7.0 Golden",
    colorSimilarity: "79%",
    clarity: "6.5 Minor Inclusions",
    cut: "7.2 Good",
    treatment: "Heated",
    isTreatmentBold: false,
    overallEvaluation: "7.1 Good",
    suggestedRange: "LKR 310K – 385K",
    informationReliability: "Medium — seller data",
  },
];

type GemstoneCompareMatrixViewProps = {
  stones?: GemstoneCompareItem[];
  initialSelectedIds?: string[];
  onAddEvaluation?: () => void;
};

export default function GemstoneCompareMatrixView({
  stones = DEFAULT_STONES,
  initialSelectedIds,
  onAddEvaluation,
}: GemstoneCompareMatrixViewProps) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (initialSelectedIds && initialSelectedIds.length > 0) {
      return initialSelectedIds;
    }
    return stones.slice(0, Math.min(2, stones.length)).map((s) => s.id);
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [quickPickId, setQuickPickId] = useState("");

  useEffect(() => {
    if (initialSelectedIds && initialSelectedIds.length > 0) {
      setSelectedIds(initialSelectedIds);
      return;
    }
    setSelectedIds((prev) => {
      const validPrev = prev.filter((id) => stones.some((s) => s.id === id));
      if (validPrev.length > 0) return validPrev;
      return stones.slice(0, Math.min(2, stones.length)).map((s) => s.id);
    });
  }, [stones, initialSelectedIds]);

  const toggleStone = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleQuickSelect = (id: string) => {
    setQuickPickId("");
    if (!id) return;
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const filteredCards = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return stones;
    return stones.filter(
      (s) =>
        s.id.toLowerCase().includes(q) ||
        (s.customStoneId || "").toLowerCase().includes(q) ||
        s.variety.toLowerCase().includes(q) ||
        s.carat.toLowerCase().includes(q)
    );
  }, [stones, searchQuery]);

  const selectedStones = useMemo(
    () => stones.filter((s) => selectedIds.includes(s.id)),
    [stones, selectedIds]
  );

  const unselectedOptions = useMemo(
    () =>
      stones
        .filter((s) => !selectedIds.includes(s.id))
        .map((s) => ({
          value: s.id,
          label: `${s.id}${s.customStoneId ? ` (${s.customStoneId})` : ""} · ${s.variety} · ${s.carat}`,
        })),
    [stones, selectedIds]
  );

  const handleAdd = () => {
    if (onAddEvaluation) {
      onAddEvaluation();
    } else {
      router.push("/history");
    }
  };

  const attributes = [
    {
      key: "variety",
      label: "VARIETY",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="font-semibold text-slate-900">{s.variety}</span>
      ),
    },
    {
      key: "carat",
      label: "WEIGHT (CARAT)",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="font-bold text-slate-900">{s.carat}</span>
      ),
    },
    {
      key: "caratScore",
      label: "SIZE ASSESSMENT (SCORE)",
      highlight: true,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-semibold">{s.caratScore || "—"}</span>
      ),
    },
    {
      key: "dimensions",
      label: "DIMENSIONS",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-semibold">{s.dimensions || "Not assessed"}</span>
      ),
    },
    {
      key: "origin",
      label: "ORIGIN",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.origin}</span>
      ),
    },
    {
      key: "color",
      label: "COLOR",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.color}</span>
      ),
    },
    {
      key: "colorSimilarity",
      label: "COLOR SIMILARITY",
      highlight: true,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.colorSimilarity}</span>
      ),
    },
    {
      key: "clarity",
      label: "CLARITY",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.clarity}</span>
      ),
    },
    {
      key: "cut",
      label: "CUT",
      highlight: true,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.cut}</span>
      ),
    },
    {
      key: "treatment",
      label: "TREATMENT",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className={s.isTreatmentBold ? "font-bold text-slate-900" : "text-slate-800 font-medium"}>
          {s.treatment}
        </span>
      ),
    },
    {
      key: "overallEvaluation",
      label: "OVERALL EVALUATION",
      highlight: true,
      render: (s: GemstoneCompareItem) => (
        <span className="font-semibold text-slate-900">{s.overallEvaluation}</span>
      ),
    },
    {
      key: "suggestedRange",
      label: "SUGGESTED B2B RANGE",
      highlight: false,
      render: (s: GemstoneCompareItem) => (
        <span className="font-bold text-slate-900">{s.suggestedRange}</span>
      ),
    },
    {
      key: "informationReliability",
      label: "INFORMATION RELIABILITY",
      highlight: true,
      render: (s: GemstoneCompareItem) => (
        <span className="text-slate-800 font-medium">{s.informationReliability}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Compare Gemstones
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Select specific gemstone evaluations below for side-by-side comparison — the system never declares a winner
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
          >
            <span className="text-base leading-none font-normal">+</span>
            Add Evaluation
          </button>
        </div>
      </div>

      {stones.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center space-y-4 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Scale className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">No Evaluations Available for Comparison</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            To compare gemstones side-by-side, complete at least two 4C evaluations. Your saved evaluations will automatically appear here.
          </p>
          <button
            type="button"
            onClick={() => router.push("/evaluate/gemstone")}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition cursor-pointer"
          >
            <span>Start New Evaluation</span>
          </button>
        </div>
      ) : (
        <>
          {/* Selection Controls Bar */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter evaluations by ID or variety..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-4">
                <ShadcnSelect
                  id="compare-stone-select"
                  value={quickPickId}
                  onValueChange={handleQuickSelect}
                  placeholder={
                    unselectedOptions.length > 0
                      ? "Select gemstone to add to compare..."
                      : "All gemstones selected"
                  }
                  disabled={unselectedOptions.length === 0}
                  options={unselectedOptions}
                />
              </div>

              <div className="md:col-span-3 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIds(stones.map((s) => s.id))}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 transition cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
              <span>
                Click any gemstone card below or use the dropdown above to select which stones to compare.
              </span>
              <span className="font-semibold text-[#183B74] bg-[#EDF2FA] px-2.5 py-0.5 rounded-full">
                Comparing {selectedStones.length} of {stones.length} gemstones
              </span>
            </div>
          </div>

          {/* Multi-Select Stone Cards */}
          <div className={`grid grid-cols-1 ${filteredCards.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"} gap-4`}>
            {filteredCards.map((stone) => {
              const isSelected = selectedIds.includes(stone.id);

              return (
                <div
                  key={stone.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => toggleStone(stone.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleStone(stone.id);
                    }
                  }}
                  className={`rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3.5 cursor-pointer transition ${
                    isSelected
                      ? "border-2 border-blue-600 bg-white shadow-xs ring-2 ring-blue-50"
                      : "border border-slate-200/90 bg-white hover:border-slate-300 shadow-2xs opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Gem Icon */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isSelected ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-400"
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                    </div>

                    {/* Stone ID & Info */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="text-sm font-bold text-slate-900 tracking-tight">
                          {stone.id}
                        </p>
                        {stone.customStoneId && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#EDF2FA] text-[#183B74]">
                            {stone.customStoneId}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {stone.variety} · {stone.carat}
                      </p>
                    </div>
                  </div>

                  {/* Selection Checkbox Indicator */}
                  <div
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition ${
                      isSelected
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-slate-300 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Matrix Table */}
          {selectedStones.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
              <p className="text-sm font-bold text-slate-800">No gemstones selected for comparison</p>
              <p className="text-xs text-slate-500">
                Select one or more gemstones from the cards or dropdown above to inspect them side-by-side.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  {/* Dark Navy Table Header */}
                  <thead>
                    <tr className="bg-[#0E172E] text-white">
                      <th className="py-3.5 px-6 text-[11px] font-extrabold uppercase tracking-wider text-slate-300 w-1/4">
                        ATTRIBUTE
                      </th>
                      {selectedStones.map((stone) => (
                        <th
                          key={stone.id}
                          className="py-3.5 px-5 text-[11px] font-extrabold uppercase tracking-wider text-white"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span>{stone.id}</span>
                              {stone.customStoneId && (
                                <span className="ml-1.5 text-[10px] font-normal text-[#E5C271]">
                                  ({stone.customStoneId})
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleStone(stone.id)}
                              title={`Remove ${stone.id} from comparison`}
                              className="p-0.5 rounded hover:bg-white/15 text-slate-300 hover:text-white transition cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Rows with Alternating Warm Highlights for Differing Attributes */}
                  <tbody className="text-xs sm:text-sm divide-y divide-slate-100/70">
                    {attributes.map((attr) => (
                      <tr
                        key={attr.key}
                        className={
                          attr.highlight
                            ? "bg-[#FEF9EE] hover:bg-[#FDF4E1] transition-colors"
                            : "bg-white hover:bg-slate-50/60 transition-colors"
                        }
                      >
                        {/* Attribute Name */}
                        <td className="py-3.5 px-6 font-extrabold text-[11px] text-slate-400 uppercase tracking-wider whitespace-nowrap">
                          {attr.label}
                        </td>

                        {/* Columns for each selected stone */}
                        {selectedStones.map((stone) => (
                          <td key={stone.id} className="py-3.5 px-5 whitespace-nowrap">
                            {attr.render(stone)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Footer Informational Note */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-normal pt-1">
            <span className="text-slate-400 text-sm">ⓘ</span>
            <span>
              Highlighted rows differ across stones. Differences are informational — suitability depends on your intent.
            </span>
          </div>
        </>
      )}
    </div>
  );
}
