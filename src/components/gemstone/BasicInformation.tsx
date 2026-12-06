"use client";

import React, { useRef } from "react";
import { ShieldCheck, AlertCircle, Check, UploadCloud, X } from "lucide-react";
import { ShadcnSelect } from "@/components/ui/select";

export interface GemstoneCardItem {
  id: string;
  name: string;
  species: string;
  subtext: string;
  image: string;
  isSupported: boolean;
  colorBand: string;
}

export const GEMSTONE_VARIETIES: GemstoneCardItem[] = [
  {
    id: "Blue Sapphire",
    name: "Blue Sapphire",
    species: "Natural Corundum",
    subtext: "Royal Blue & Cornflower Blue grading rules in force",
    image: "/images/gemstones/ceylon-blue-sapphire.jpg",
    isSupported: true,
    colorBand: "bg-[#0E1A2B]",
  },
  {
    id: "Padparadscha",
    name: "Padparadscha",
    species: "Natural Corundum",
    subtext: "Delicate pinkish-orange to orangey-pink balance",
    image: "/images/gemstones/padparadscha-sapphire.jpg",
    isSupported: true,
    colorBand: "bg-[#5C2516]",
  },
  {
    id: "Ruby",
    name: "Ruby",
    species: "Natural Corundum",
    subtext: "Pigeon Blood to Purplish Red corundum grading",
    image: "/images/gemstones/ceylon-ruby.jpg",
    isSupported: true,
    colorBand: "bg-[#561124]",
  },
  {
    id: "Yellow Sapphire",
    name: "Yellow Sapphire",
    species: "Corundum",
    subtext: "Golden & Canary yellow tone scoring in research",
    image: "/images/gemstones/yellow-sapphire.jpg",
    isSupported: false,
    colorBand: "bg-[#684C13]",
  },
  {
    id: "Pink Sapphire",
    name: "Pink Sapphire",
    species: "Corundum",
    subtext: "Hot pink to pastel magenta scoring model in research",
    image: "/images/gemstones/pink-sapphire.jpg",
    isSupported: false,
    colorBand: "bg-[#5A183B]",
  },
  {
    id: "White / Colourless Sapphire",
    name: "White / Colourless Sapphire",
    species: "Corundum",
    subtext: "Leucosapphire diamond-substitute cut rules in research",
    image: "/images/gemstones/white-sapphire.jpg",
    isSupported: false,
    colorBand: "bg-[#222938]",
  },
  {
    id: "Star Sapphire",
    name: "Star Sapphire",
    species: "Phenomenal Corundum",
    subtext: "6-ray asterism chatoyancy model in research",
    image: "/images/gemstones/star-sapphire.jpg",
    isSupported: false,
    colorBand: "bg-[#0E1A2B]",
  },
];

const SHAPE_OPTIONS = [
  "Oval · Mixed Cut",
  "Cushion · Modified Brilliant",
  "Round · Brilliant Cut",
  "Emerald / Octagonal Step Cut",
  "Pear · Modified Brilliant",
  "Heart · Brilliant Cut",
  "Cabochon (Smooth Dome)",
];

type BasicInformationProps = {
  variety: string;
  onVarietyChange: (value: string) => void;
  gemstoneCode?: string;
  onGemstoneCodeChange?: (value: string) => void;
  naturalStatus?: "Natural" | "Lab-Grown" | "Not specified";
  onNaturalStatusChange?: (value: "Natural" | "Lab-Grown") => void;
  shape?: string;
  onShapeChange?: (value: string) => void;
  photoUrl?: string;
  onPhotoChange?: (value: string) => void;
};

export default function BasicInformation({
  variety,
  onVarietyChange,
  gemstoneCode = "",
  onGemstoneCodeChange,
  naturalStatus = "Not specified",
  onNaturalStatusChange,
  shape = "Oval · Mixed Cut",
  onShapeChange,
  photoUrl = "",
  onPhotoChange,
}: BasicInformationProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedVarietyObj =
    GEMSTONE_VARIETIES.find(
      (v) =>
        v.id.toLowerCase() === variety.toLowerCase() ||
        v.name.toLowerCase() === variety.toLowerCase() ||
        (variety.toLowerCase().includes("blue") && v.id === "Blue Sapphire") ||
        (variety.toLowerCase().includes("pad") && v.id === "Padparadscha") ||
        (variety.toLowerCase().includes("ruby") && v.id === "Ruby")
    ) || GEMSTONE_VARIETIES[0];

  const isCurrentSupported = selectedVarietyObj.isSupported;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Please upload an image smaller than 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result as string;
      if (onPhotoChange && result) {
        onPhotoChange(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    if (onPhotoChange) onPhotoChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-8">
      {/* ================= 1. VARIETY SELECTOR CARDS ================= */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <label className="text-sm font-bold text-[#0E1A2B] block">
              Gemstone Variety <span className="text-[#8B1D3B]">*</span>
            </label>
            <p className="text-xs text-[#5B6474]">
              Select the species and color variety. Only varieties with calibrated CAGS scoring models are enabled for active evaluation.
            </p>
          </div>
          <span className="font-mono-tabular text-xs text-[#5B6474] font-medium">
            3 supported · 4 in development
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {GEMSTONE_VARIETIES.map((item) => {
            const isSelected = selectedVarietyObj.id === item.id;
            const isSupported = item.isSupported;

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isSupported) return;
                  onVarietyChange(item.name);
                }}
                aria-disabled={!isSupported}
                className={`relative rounded-2xl overflow-hidden flex flex-col justify-between transition duration-200 ${
                  !isSupported
                    ? "cursor-not-allowed bg-[#F4F0E8]/70 border border-[#E4DDD1] opacity-65 select-none"
                    : isSelected
                    ? "cursor-pointer border-2 border-[#183B74] ring-4 ring-[#183B74]/10 shadow-md bg-white"
                    : "cursor-pointer border border-[#E4DDD1] bg-white hover:border-[#CFC5B4] hover:shadow-sm group"
                }`}
              >
                {/* Thumbnail */}
                <div className={`h-36 w-full relative ${item.colorBand} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-full h-full object-cover transition duration-300 ${
                      isSupported ? "group-hover:scale-105" : "grayscale-50"
                    }`}
                  />

                  {/* Badges Top */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md shadow-xs ${
                        isSupported
                          ? "bg-[#16654B] text-white"
                          : "bg-[#0E1A2B]/90 text-[#E5C271] border border-[#E5C271]/30 backdrop-blur-xs"
                      }`}
                    >
                      {isSupported ? "Supported" : "Coming soon"}
                    </span>

                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#183B74] text-white flex items-center justify-center text-xs font-bold shadow-md">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Info Footer */}
                <div className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className={`font-display text-base font-bold leading-tight ${isSupported ? "text-[#0E1A2B]" : "text-[#5B6474]"}`}>
                      {item.name}
                    </h3>
                    {!isSupported && (
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A5915] bg-[#FBF5E6] px-1.5 py-0.5 rounded border border-[#E5C271]/40">
                        In Dev
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#5B6474] leading-snug line-clamp-2">
                    {isSupported
                      ? item.subtext
                      : "CAGS evaluation & pricing rules in development. Not available for new evaluations."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Warning if unsupported variety is selected */}
        {!isCurrentSupported && (
          <div className="p-4 rounded-xl bg-[#FBF5E6] border border-[#E5C271]/50 text-xs text-[#7A5915] flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#9A7222] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block">
                Evaluation Not Yet Supported for {selectedVarietyObj.name}
              </span>
              <p className="leading-relaxed">
                Scientific scoring weights and market reference datasets are currently undergoing CAGS gemmological review for this variety.
                To complete an automated evaluation and generate a report, please select{" "}
                <strong>Blue Sapphire</strong>, <strong>Padparadscha</strong>, or <strong>Ruby</strong>.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ================= 2. NATURAL VS LAB-GROWN DECLARATION ================= */}
      <div className="bg-white rounded-2xl border border-[#E4DDD1] p-5 sm:p-6 shadow-2xs space-y-4">
        <div>
          <label className="text-xs sm:text-sm font-bold text-[#0E1A2B] block">
            Natural vs. Lab-Grown Declaration <span className="text-[#8B1D3B]">*</span>
          </label>
          <p className="text-xs text-[#5B6474] mt-0.5">
            Gemological grading systems evaluate natural geological specimens and laboratory-synthesized crystals under separate protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            id="natural-status-natural"
            onClick={() => onNaturalStatusChange && onNaturalStatusChange("Natural")}
            className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
              naturalStatus === "Natural"
                ? "bg-[#EDF2FA] border-[#183B74] ring-2 ring-[#183B74]/15"
                : "bg-[#FAF8F4] border-[#E4DDD1] hover:border-[#CFC5B4]"
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-[#EBF6F1] text-[#16654B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0E1A2B]">Natural Corundum</span>
                <span className="text-[10px] bg-[#EBF6F1] text-[#16654B] border border-[#16654B]/25 px-1.5 py-0.5 rounded font-bold">
                  Engine Calibrated
                </span>
              </div>
              <p className="text-[11px] text-[#5B6474] mt-1">
                Formed via natural geological metamorphic or igneous crystallization. Supported by Open 4Cs price comparables.
              </p>
            </div>
          </div>

          <div
            id="natural-status-labgrown"
            onClick={() => onNaturalStatusChange && onNaturalStatusChange("Lab-Grown")}
            className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
              naturalStatus === "Lab-Grown"
                ? "bg-[#FBF5E6] border-[#9A7222] ring-2 ring-[#9A7222]/20"
                : "bg-[#FAF8F4] border-[#E4DDD1] hover:border-[#CFC5B4]"
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-[#FBF5E6] text-[#9A7222] flex items-center justify-center shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0E1A2B]">Lab-Grown / Synthetic</span>
                <span className="text-[10px] bg-[#EFE9DC] text-[#475162] px-1.5 py-0.5 rounded font-bold">
                  Separate Market
                </span>
              </div>
              <p className="text-[11px] text-[#5B6474] mt-1">
                Synthesized via Flame Fusion (Verneuil), Flux, or Hydrothermal methods.
              </p>
            </div>
          </div>
        </div>

        {naturalStatus === "Lab-Grown" && (
          <div className="p-3.5 rounded-xl bg-[#FBF5E6] border border-[#E5C271]/50 text-xs text-[#7A5915]">
            <strong>Honest Pricing Disclosure:</strong> Open 4Cs scoring rules and price comparables are calibrated exclusively for natural corundum. Lab-grown corundum operates under industrial production supply curves and is not currently priced by this engine.
          </div>
        )}
      </div>

      {/* ================= 3. PHOTO REFERENCE UPLOAD ================= */}
      <div className="bg-white rounded-2xl border border-[#E4DDD1] p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <label className="text-xs sm:text-sm font-bold text-[#0E1A2B] block">
              Gemstone Photographic Reference <span className="text-[#8D99AC] font-normal">(Optional)</span>
            </label>
            <p className="text-xs text-[#5B6474] mt-0.5">
              Attach a face-up photograph of the gemstone. The image is included in your generated assessment report.
            </p>
          </div>
          <span className="text-xs text-[#5B6474] font-medium shrink-0">JPG, PNG, WebP up to 5MB</span>
        </div>

        {photoUrl ? (
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF8F4] border border-[#E4DDD1]">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EFE9DC] shrink-0 border border-[#D6CEC0] relative">
              <img
                src={photoUrl}
                alt="Gemstone preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold text-[#0E1A2B] block truncate">
                Photographic reference attached
              </span>
              <p className="text-[11px] text-[#5B6474] mt-0.5">
                Ready to be embedded into Open 4Cs Assessment Report PDF.
              </p>
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="mt-2 text-xs font-bold text-[#8B1D3B] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove photo</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#D6CEC0] hover:border-[#183B74] hover:bg-[#EDF2FA]/40 rounded-2xl p-6 text-center cursor-pointer transition"
          >
            <UploadCloud className="w-8 h-8 text-[#183B74] mx-auto mb-2" />
            <span className="text-xs font-bold text-[#0E1A2B] block">
              Click to select or drag and drop gemstone photograph
            </span>
            <p className="text-[11px] text-[#5B6474] mt-1">
              Supports standard high-resolution gemstone macro photography
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        )}

        <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E4DDD1] text-[11px] text-[#5B6474]">
          <strong>Neutral Disclosure:</strong> Visual reference only. Consumer smartphone photos cannot determine natural origin, microscopic inclusion relief, or quantitative spectral absorption.
        </div>
      </div>

      {/* ================= 4. GEMSTONE ID & CUT SHAPE ================= */}
      <div className="bg-white rounded-2xl border border-[#E4DDD1] p-5 sm:p-6 shadow-2xs space-y-4">
        <h3 className="text-xs sm:text-sm font-bold text-[#0E1A2B]">
          Identification &amp; Faceting Style
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-[#3B4252] mb-1.5">
              Gemstone Lot / Inventory ID <span className="text-[#8D99AC] font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={gemstoneCode}
              onChange={(e) => onGemstoneCodeChange && onGemstoneCodeChange(e.target.value)}
              placeholder="e.g. CEY-2026-0847"
              className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/60 px-3.5 py-2.5 text-xs text-[#121824] outline-none transition focus:bg-white focus:border-[#183B74] focus:ring-2 focus:ring-[#183B74]/15"
            />
            <p className="text-[10px] text-[#5B6474] mt-1">
              Used to track this stone in your evaluation history and on PDF reports.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3B4252] mb-1.5">
              Shape &amp; Cutting Style <span className="text-[#8B1D3B]">*</span>
            </label>
            <ShadcnSelect
              value={shape || SHAPE_OPTIONS[0]}
              onValueChange={(val) => onShapeChange && onShapeChange(val)}
              options={SHAPE_OPTIONS}
              placeholder="Select shape..."
            />
            <p className="text-[10px] text-[#5B6474] mt-1">
              Determines acceptable length-to-width and depth tolerances on the Cut step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
