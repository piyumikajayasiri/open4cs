import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Layers, Scale, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Open 4Cs | Ceylon Gemstone Evaluation & Methodology",
  description:
    "Learn about the Open 4Cs individual software engineering project, its 5-step 4Cs scoring workflow, and reviewed market evidence architecture.",
};

const evaluationPillars = [
  {
    step: "01",
    title: "Calibrated Physical Inputs",
    description:
      "Users record structured gemmological traits across Color, Clarity, Cut dimensions (mm), Carat weight, Treatment, and Origin reliability.",
    Icon: Compass,
  },
  {
    step: "02",
    title: "Deterministic Rule Engine v4.2",
    description:
      "Every evaluation runs deterministic mathematical weightings (Color 35%, Clarity 25%, Cut 25%, Carat 15%) with full audit-trace formulas.",
    Icon: Scale,
  },
  {
    step: "03",
    title: "Evidence-Separated Pricing",
    description:
      "Retail asking prices and verified wholesale transactions are kept strictly segregated so market bases are never conflated.",
    Icon: Layers,
  },
  {
    step: "04",
    title: "CBSL Currency Normalization",
    description:
      "Converts regional retail observations (INR, USD) into Sri Lankan Rupees (LKR) using dated Central Bank of Sri Lanka indicative rates.",
    Icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Comprehensive Audit Report",
    description:
      "Issues collision-checked A4 PDF reports detailing 4Cs sub-scores, comparable references, and explicit decision-support disclaimers.",
    Icon: BookOpen,
  },
];

const referenceGallery = [
  {
    src: "/images/gemstones/ceylon-blue-sapphire.jpg",
    title: "Blue Sapphire",
    meta: "Faceted Corundum · CC BY-SA 3.0",
  },
  {
    src: "/images/gemstones/padparadscha-sapphire.jpg",
    title: "Padparadscha",
    meta: "Pinkish-Orange Corundum · Public Domain",
  },
  {
    src: "/images/gemstones/ceylon-ruby.jpg",
    title: "Ceylon Ruby",
    meta: "Red Corundum · CC BY-SA 4.0",
  },
  {
    src: "/images/gemstones/yellow-sapphire.jpg",
    title: "Yellow Sapphire",
    meta: "Golden Oval Corundum · CC BY-SA 3.0",
  },
];

export default function AboutPage() {
  return (
<<<<<<< HEAD
    <main className="bg-[#FAF8F4] text-[#121824]">
      {/* 1. EDITORIAL MASTHEAD HERO (Light Parchment Contrast vs Home's Dark Hero) */}
      <section className="border-b border-[#E4DDD1] bg-[#FAF8F4] py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
=======
<<<<<<< HEAD
    <main className="bg-[#F8FAFC] text-slate-900">
      <section
        className="border-b border-slate-200 bg-cover bg-center lg:h-100vh py-12 lg:py-20"
        style={{
          backgroundImage:
            "linear-gradient(110deg, rgba(248, 250, 252, 0.96) 0%, rgba(248, 250, 252, 0.88) 45%, rgba(11, 21, 48, 0.5) 100%), url('/images/gemstones/ceylon-blue-sapphire.jpg')",
        }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              About Us
            </h1>
=======
    <main className="about-page bg-[#F8FAFC] text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Hero Section */}
      <section className="about-hero relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-blue-100 bg-[linear-gradient(135deg,#f8fbff_0%,#fff_50%,#eef5ff_100%)] py-12 sm:py-16 lg:py-20">
        <div className="about-glow about-glow-one" aria-hidden="true" />
        <div className="about-glow about-glow-two" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
>>>>>>> 1d309637f76a2cf1900f62d181399d595280caf0
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="animate-atelier-rise space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#B8532E] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#B8532E]">
                Individual Software Engineering &amp; Gemmological Research Project
              </div>
>>>>>>> 3ba1d9e00c2471ef3d7a8650803a80192da97f94

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0E1A2B] sm:text-5xl lg:text-6xl">
                About Open 4Cs
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#475162]">
                Open 4Cs is an independent software engineering and gemmological decision-support platform designed to bring transparent, reproducible, and explainable 4Cs assessment to Sri Lankan corundum.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/evaluate/gemstone"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#183B74]"
                >
                  Start an Evaluation
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D6CEC0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0E1A2B] transition hover:bg-[#F4F0E8]"
                >
                  Explore Gemstone Guide
                </Link>
              </div>
            </div>

            {/* Dual Photographic Examination Collage */}
            <div className="animate-editorial-curtain lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 relative h-72 sm:h-88 overflow-hidden rounded-2xl border border-[#DFD6C7] bg-[#0E1A2B] shadow-lg">
                  <Image
                    src="/images/editorial/microscope-inspection.jpg"
                    alt="Gemmologist examining a faceted pink sapphire under a stereomicroscope"
                    fill
                    sizes="(max-width: 1024px) 66vw, 420px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#E5C271]">
                      Optical Examination
                    </p>
                    <p className="text-xs sm:text-sm font-semibold mt-0.5">
                      Microscopic inclusion &amp; clarity inspection
                    </p>
                  </div>
                </div>

                <div className="col-span-4 space-y-4">
                  <div className="relative h-40 sm:h-48 overflow-hidden rounded-2xl border border-[#DFD6C7] bg-[#0E1A2B] shadow-md">
                    <Image
                      src="/images/editorial/ratnapura-corundum.jpg"
                      alt="Natural twinned sapphire crystal specimen from Ratnapura, Sri Lanka"
                      fill
                      sizes="(max-width: 1024px) 33vw, 220px"
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-2xl border border-[#E4DDD1] bg-white p-4 text-xs">
                    <p className="font-mono-tabular text-lg font-bold text-[#183B74]">v4.2</p>
                    <p className="mt-0.5 font-semibold text-[#0E1A2B]">Audited Formula Set</p>
                    <p className="mt-1 text-[11px] text-[#5B6474]">Every factor scored without hidden weights.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ORIGIN & PURPOSE — ASYMMETRIC STORYTELLING */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E4DDD1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 relative">
              <div className="relative h-72 sm:h-84 overflow-hidden rounded-2xl border border-[#E4DDD1] bg-[#0E1A2B] shadow-lg">
                <Image
                  src="/images/editorial/triplet-loupe.jpg"
                  alt="10x achromatic triplet loupe used for gemstone inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#E5C271]">
                    10× Triplet Standard
                  </p>
                  <p className="font-display text-xl font-semibold mt-0.5">
                    Observation separated from price inference.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#183B74]">
                Origin &amp; Purpose
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A2B]">
                Why Open 4Cs Was Built
              </h2>
              <p className="text-base leading-relaxed text-[#475162]">
                In traditional gemstone markets, pricing and quality judgements often occur informally, making it difficult for students, novice gemmologists, and independent buyers to verify why one stone commands a significantly higher benchmark than another.
              </p>
              <p className="text-base leading-relaxed text-[#475162]">
                Open 4Cs was engineered as an individual software engineering project to offer a structured, auditable alternative. By connecting standardized 4Cs grading algorithms to reviewed market comparables, the system ensures every assessment remains reproducible and transparent—without claiming laboratory certification authority.
              </p>

              <div className="pt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Educational Clarity</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    Shows how tone depth, inclusion severity, and pavilion windowing move quality scores.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Sri Lankan Corundum</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    Focused on Ceylon Blue Sapphire, Padparadscha, and Ruby grading characteristics.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Honest Thresholds</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    Withholds commercial estimates and surfaces evidence-gap warnings when comparables are scarce.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EVALUATION WORKFLOW ARCHITECTURE (Dark Sapphire Band) */}
      <section className="bg-[#0E1A2B] bg-facet-lattice py-16 sm:py-20 text-white border-b border-[#22324A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C271]">
              Technical Architecture
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Five-Step Evaluation &amp; Valuation Process
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#C5CEDB]">
              Each stage strictly isolates physical gemstone grading from historical market pricing comparables.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {evaluationPillars.map(({ step, title, description, Icon }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/12 bg-[#13233A] p-6 transition-colors hover:border-[#E5C271]/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex rounded-xl bg-white/8 p-2.5 text-[#E5C271]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-[#9AA6B8]">
                    STEP {step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B8C2D1]">
                  {description}
                </p>
              </article>
            ))}

            <article className="flex flex-col justify-between rounded-2xl border border-[#E5C271]/35 bg-[#162944] p-6">
              <div>
                <span className="inline-block rounded bg-[#E5C271]/15 border border-[#E5C271]/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E5C271] mb-3">
                  Verification &amp; Governance
                </span>
                <h3 className="font-display text-xl font-bold text-white">Immutable Audit History</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#C5CEDB]">
                  Every completed assessment receives a collision-resistant identifier (e.g. <span className="font-mono-tabular text-[#E5C271]">CEY-8AD0A76F</span>) and sanitized public QR verification record.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10">
                <Link
                  href="/evaluate/gemstone"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5C271] hover:underline"
                >
                  Open the evaluation workbench <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. PHOTOGRAPHIC SPECIMEN REGISTER */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#183B74]">
                Visual Standards
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A2B]">
                Specimen Photography &amp; Attribution
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#5B6474]">
              All visual references on Open 4Cs are authentic Wikimedia Commons photographs under Creative Commons or Public Domain licenses.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {referenceGallery.map((item) => (
              <div
                key={item.title}
                className="atelier-card overflow-hidden rounded-2xl border border-[#E4DDD1] bg-white"
              >
                <div className="relative h-48 w-full bg-[#0E1A2B] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-[#0E1A2B]">{item.title}</h3>
                  <p className="mt-1 text-[11px] text-[#5B6474]">{item.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
