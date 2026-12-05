import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Gem,
  Landmark,
  Microscope,
  PlayCircle,
  Scale,
  ShieldCheck,
} from "lucide-react";
import StartEvaluationCTA from "@/components/home/StartEvaluationCTA";

const fourCsPillars = [
  {
    code: "01",
    title: "Color Grade",
    weight: "35% Weight",
    accent: "text-[#183B74]",
    badgeClass: "bg-[#0E1A2B]/90 text-[#E5C271] border-[#E5C271]/40",
    subtitle: "Hue · Tone (1–9) · Saturation · Zoning",
    image: "/images/gemstones/ceylon-blue-sapphire.jpg",
    alt: "Faceted Ceylon Royal Blue Sapphire color specimen",
    description:
      "Evaluates primary hue purity, lightness/darkness tone scale, chromatic intensity, and face-up colour distribution uniformity.",
    checks: [
      "Variety-guarded hue catalogs",
      "GIA-aligned 1–9 tone scale",
      "Saturation multiplier scoring",
    ],
  },
  {
    code: "02",
    title: "Clarity & Inclusions",
    weight: "25% Weight",
    accent: "text-[#B8532E]",
    badgeClass: "bg-[#3A1C14]/90 text-[#F9E3C6] border-[#F9E3C6]/30",
    subtitle: "Naked Eye · 10x Loupe · Transparency",
    image: "/images/editorial/microscope-inspection.jpg",
    alt: "Gemmological microscope clarity inspection under tweezers",
    description:
      "Separates naked-eye visibility from 10x loupe magnification while logging internal silk needles, feathers, and diaphaneity.",
    checks: [
      "Dual-stage loupe protocol",
      "Inclusion position mapping",
      "Independent transparency score",
    ],
  },
  {
    code: "03",
    title: "Cut & Symmetry",
    weight: "25% Weight",
    accent: "text-[#8B1D3B]",
    badgeClass: "bg-[#2C101B]/90 text-[#F7D7DF] border-[#F7D7DF]/30",
    subtitle: "Proportions · L/W Ratio · Windowing",
    image: "/images/editorial/lapidary-wheel-srilanka.jpg",
    alt: "Sri Lankan traditional gemstone lapidary faceting wheel",
    description:
      "Calculates length-to-width ratio, total depth percentage, light extinction, facet symmetry, and pavilion bulge deductions.",
    checks: [
      "Automatic depth % geometry",
      "Windowing & extinction audit",
      "Shape-calibrated thresholds",
    ],
  },
  {
    code: "04",
    title: "Carat Weight",
    weight: "15% Weight",
    accent: "text-[#9A7222]",
    badgeClass: "bg-[#241B0A]/90 text-[#F5DF9D] border-[#F5DF9D]/30",
    subtitle: "Weight Tiers · Rarity Curve · Spread",
    image: "/images/gemstones/yellow-sapphire.jpg",
    alt: "Oval faceted Ceylon yellow sapphire weight reference",
    description:
      "Positions specimen mass along non-linear natural corundum rarity curves, accounting for millimeter spread and per-carat valuation.",
    checks: [
      "Calibrated per-carat basis",
      "Natural milestone step tiers",
      "Weight vs. millimeter spread check",
    ],
  },
];

const workflowStages = [
  {
    step: "01",
    title: "Gemstone Input",
    desc: "Select supported variety, natural origin declaration, cut shape, and attach high-resolution photography.",
    Icon: Gem,
  },
  {
    step: "02",
    title: "4Cs Observation",
    desc: "Record calibrated face-up colour metrics, eye & loupe inclusion clarity, millimeter proportions, and carat weight.",
    Icon: Microscope,
  },
  {
    step: "03",
    title: "Deterministic Scoring",
    desc: "Rule Engine v4.2 computes reproducible 1–10 scores across all 4Cs with explicit weighting factors.",
    Icon: Scale,
  },
  {
    step: "04",
    title: "Evidence Matching",
    desc: "Correlates traits against verified wholesale transactions and retail listings normalized via dated CBSL FX rates.",
    Icon: Landmark,
  },
  {
    step: "05",
    title: "Signed PDF Dossier",
    desc: "Issues an explainable market valuation band alongside a multi-page A4 audit report and QR verification ID.",
    Icon: FileCheck2,
  },
];

export default function Home() {
  return (
    <main className="bg-[#FAF8F4] text-[#121824]">
      {/* 1. ATELIER HERO — Deep Ceylon Sapphire Ink */}
      <section className="relative overflow-hidden border-b border-[#1E314A] bg-[#0E1A2B] bg-facet-lattice py-14 sm:py-18 lg:py-22 text-white">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Value Proposition */}
            <div className="animate-atelier-rise space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border-l-2 border-[#E5C271] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C271]">
                <span>Ceylon Corundum Standard · Deterministic 4Cs</span>
              </div>

              <h1 className="font-display text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
                Evaluate your gemstone.
                <span className="mt-1.5 block text-[#E5C271]">
                  Understand its market value.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#C5CEDB] leading-relaxed">
                Open 4Cs standardizes Sri Lankan corundum appraisal through a rule-based 4Cs model, dated CBSL FX normalization, and strictly segregated wholesale evidence—built for gemmologists, traders, and collectors.
              </p>

              <StartEvaluationCTA variant="hero" />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-5 text-xs font-medium text-[#C5CEDB]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E5C271]" />
                  <span>Deterministic 4Cs scoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E5C271]" />
                  <span>Dated CBSL FX conversion</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#E5C271]" />
                  <span>Verifiable PDF audit trail</span>
                </div>
              </div>
            </div>

            {/* Right Column: Museum-Framed Specimen Benchmark Card */}
            <div className="lg:col-span-5">
              <div className="group rounded-3xl border border-[#E5C271]/35 bg-[#FAF8F4] p-5 text-[#121824] shadow-[0_32px_90px_-30px_rgba(4,9,18,0.85)] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between border-b border-[#E4DDD1] pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#0E1A2B]">Specimen Benchmark</span>
                    <span className="text-[#C7BFA9]">·</span>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#5B6474]">
                      CEY-2026-0847
                    </span>
                  </div>
                  <span className="rounded-full border border-[#16654B]/30 bg-[#EBF6F1] px-2.5 py-0.5 text-[11px] font-bold text-[#16654B]">
                    Rule Engine v4.2
                  </span>
                </div>

                {/* Photographic Showcase */}
                <div className="relative my-3.5 h-56 overflow-hidden rounded-2xl border border-[#E4DDD1] bg-[#0B1524]">
                  <Image
                    src="/images/gemstones/ceylon-blue-sapphire.jpg"
                    alt="Natural Ceylon Royal Blue Sapphire specimen"
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-white/15 bg-[#0E1A2B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      Corundum · Natural Blue Sapphire
                    </span>
                    <span className="font-mono-tabular rounded-lg bg-[#E5C271] px-2.5 py-1 text-[11px] font-bold text-[#0E1A2B]">
                      2.45 ct
                    </span>
                  </div>
                </div>

                {/* Calibrated 4C Scoring Bars */}
                <div className="space-y-3 pt-1">
                  <div>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-[#5B6474]">Color Grade</span>
                      <span className="font-mono-tabular text-[#0E1A2B]">
                        Royal Blue · Vivid (8.8/10)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFE9DC]">
                      <div className="h-full rounded-full bg-[#183B74]" style={{ width: "88%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-[#5B6474]">Clarity &amp; Loupe</span>
                      <span className="font-mono-tabular text-[#0E1A2B]">
                        Eye-clean · Minor Silk (8.5/10)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFE9DC]">
                      <div className="h-full rounded-full bg-[#16654B]" style={{ width: "85%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span className="text-[#5B6474]">Cut Geometry</span>
                      <span className="font-mono-tabular text-[#0E1A2B]">
                        64.2% Depth · Balanced (8.2/10)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFE9DC]">
                      <div className="h-full rounded-full bg-[#9A7222]" style={{ width: "82%" }} />
                    </div>
                  </div>
                </div>

                {/* Valuation Banner */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#0E1A2B] p-4 text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9AA6B8]">
                      Indicative Wholesale Band
                    </p>
                    <p className="font-mono-tabular mt-0.5 text-base sm:text-lg font-bold text-white">
                      LKR 1,480,000 – 1,650,000
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block rounded-lg border border-[#E5C271]/40 bg-[#E5C271]/15 px-2.5 py-1 text-[11px] font-semibold text-[#E5C271]">
                      ±10% Band
                    </span>
                    <p className="mt-1 text-[10px] text-[#9AA6B8]">Sri Lankan B2B</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE PILLARS: THE 4CS FRAMEWORK */}
      <section id="framework" className="border-b border-[#E4DDD1] bg-[#FAF8F4] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block border-l-2 border-[#183B74] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#183B74]">
              The 4Cs Framework
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0E1A2B] sm:text-4xl lg:text-5xl">
              Objective, Multi-Factor Gemstone Evaluation
            </h2>
            <p className="mt-3 text-base text-[#475162] leading-relaxed">
              Every specimen is examined across four international gemmological dimensions using transparent mathematical weightings calibrated for Sri Lankan corundum.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {fourCsPillars.map((pillar) => (
              <article
                key={pillar.code}
                className="atelier-card flex flex-col justify-between rounded-2xl border border-[#E4DDD1] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="relative mb-5 h-44 w-full overflow-hidden rounded-xl border border-[#E4DDD1] bg-[#0E1A2B]">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover"
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs ${pillar.badgeClass}`}
                    >
                      {pillar.weight}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-[#0E1A2B]">
                      {pillar.title}
                    </h3>
                    <span className="font-mono-tabular text-xs font-bold text-[#9AA6B8]">
                      {pillar.code}
                    </span>
                  </div>
                  <p className={`mt-1 text-xs font-semibold ${pillar.accent}`}>
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-[#475162] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#F0EAE0] pt-4 text-xs text-[#3B4252]">
                  {pillar.checks.map((check) => (
                    <li key={check} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#16654B]" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORKFLOW: 5-STAGE ARCHITECTURAL TIMELINE */}
      <section id="how-it-works" className="border-b border-[#E4DDD1] bg-white bg-atelier-grid py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#B8532E] mb-2">
              Structured Appraisal Workflow
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1A2B] sm:text-4xl lg:text-5xl">
              From Physical Loupe to Audit Report
            </h2>
            <p className="mt-3 text-base text-[#475162] leading-relaxed">
              Five transparent stages turning bench measurements into reproducible scores and verified pricing context.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {workflowStages.map(({ step, title, desc, Icon }) => (
              <div
                key={step}
                className="atelier-card rounded-2xl border border-[#E4DDD1] bg-[#FAF8F4] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tabular text-2xl font-bold text-[#183B74]">
                    {step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4DDD1] bg-white text-[#0E1A2B]">
                    <Icon className="h-5 w-5 text-[#183B74]" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0E1A2B] mb-2">
                  {title}
                </h3>
                <p className="text-xs text-[#475162] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0E1A2B] hover:border-[#0E1A2B] transition"
            >
              <span>Explore methodology and research architecture</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CRAFT & FACETING FILM SHOWCASE */}
      <section className="border-b border-[#1E314A] bg-[#0E1A2B] py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#E5C271]/30 bg-[#08101C] p-2.5 shadow-2xl">
            <div className="aspect-video overflow-hidden rounded-2xl bg-[#050A12]">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/KpZ4VQ9cExw?rel=0"
                title="Gemstone faceting: the cutting of a sapphire"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 border-l-2 border-[#E5C271] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C271]">
              <PlayCircle className="h-4 w-4" />
              <span>Traditional Sri Lankan Craft</span>
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Every facet tells part of the story.
            </h2>
            <p className="text-base leading-relaxed text-[#C5CEDB]">
              Watch a rough crystal take shape on the lapidary wheel. Open 4Cs translates the finished stone&apos;s cut proportions, depth geometry, clarity characteristics, and chromatic profile into an auditable record.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/guide"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E5C271] hover:bg-[#DFB759] px-5 py-2.5 text-sm font-bold text-[#0E1A2B] transition"
              >
                <span>Open Gemstone Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://www.youtube.com/watch?v=KpZ4VQ9cExw"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C271] hover:text-white transition"
              >
                <span>Watch on YouTube</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EVIDENCE INTEGRITY GUARANTEES */}
      <section className="border-b border-[#E4DDD1] bg-[#F4F0E8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#E4DDD1] bg-white p-7 shadow-2xs">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF2FA] text-[#183B74]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0E1A2B]">
                Dual-Market Evidence Isolation
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-[#475162] leading-relaxed">
                Completed wholesale transactions and retail asking listings remain strictly segregated. Asking prices never synthesize wholesale benchmarks without real completed comparables.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4DDD1] bg-white p-7 shadow-2xs">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF6F1] text-[#16654B]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0E1A2B]">
                CBSL Currency Normalization
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-[#475162] leading-relaxed">
                Cross-border trade observations in USD or INR convert into Sri Lankan Rupees (LKR) using dated Central Bank of Sri Lanka indicative exchange rates with full provenance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4DDD1] bg-white p-7 shadow-2xs">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F9ECEF] text-[#8B1D3B]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0E1A2B]">
                Immutable Snapshot Traceability
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-[#475162] leading-relaxed">
                Saved evaluations lock specimen inputs, active rule versions, and matched reference IDs at creation so historical PDF dossiers remain immune to future market drift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLOSING INVITATION BANNER */}
      <section id="evaluation" className="scroll-mt-20 bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#E5C271]/35 bg-[#0E1A2B] bg-facet-lattice p-8 sm:p-14 text-center text-white shadow-2xl space-y-6">
            <span className="inline-block rounded-full border border-[#E5C271]/40 bg-[#E5C271]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#E5C271]">
              Interactive Corundum Workbench
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Ready to Evaluate Your Specimen?
            </h2>

            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#C5CEDB] leading-relaxed">
              Step through the guided wizard for natural Blue Sapphire, Padparadscha, or Ruby to generate explainable 4Cs scores and export your auditable A4 report.
            </p>

            <StartEvaluationCTA variant="banner" />

            <div className="flex flex-wrap items-center justify-center gap-6 border-t border-white/12 pt-5 text-xs text-[#9AA6B8]">
              <span>Guided Multi-Factor Flow</span>
              <span>·</span>
              <span>Auto-Saved Browser Drafts</span>
              <span>·</span>
              <span>2-Page PDF Audit Report</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
