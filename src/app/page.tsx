import Link from "next/link";
import Image from "next/image";
import StartEvaluationCTA from "@/components/home/StartEvaluationCTA";

export default function Home() {
  return (
    <main className="bg-[#F8FAFC] text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* 1. HERO SECTION */}
      <section className="home-hero relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-blue-100 bg-[linear-gradient(135deg,#f8fbff_0%,#fff_48%,#eef5ff_100%)] py-10 sm:py-12 lg:py-14">
        <div className="pointer-events-none absolute -right-32 -top-36 h-[32rem] w-[32rem] rounded-full bg-blue-200/35 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-52 -left-32 h-[30rem] w-[30rem] rounded-full bg-cyan-100/60 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Value Proposition & Dynamic CTA */}
            <div className="hero-copy space-y-6 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                Objective 4Cs Evaluation • Evidence-Based Valuation • Sri Lankan Corundum
              </div>

              <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.8rem]">
                Evaluate your gemstone.
                <span className="mt-2 block bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">Understand its market value.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Open 4Cs standardizes gemstone assessment through a rigorous, rule-based 4Cs scoring model and transparent market comparables. Designed for gemmologists, traders, and collectors evaluating natural Ceylon corundum.
              </p>

              {/* Dynamic CTA that respects auth state and existing draft resumption */}
              <StartEvaluationCTA variant="hero" />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600">
                <div className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Deterministic 4Cs scoring</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Dated CBSL FX conversion</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Verifiable PDF audit trail</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Specimen Preview Card */}
            <div className="hero-visual lg:col-span-5">
              <div className="group relative rounded-[1.75rem] border border-white/80 bg-white/85 p-4 shadow-[0_28px_80px_-30px_rgba(30,64,175,0.38)] backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_90px_-30px_rgba(30,64,175,0.48)] sm:p-5">
                {/* Header Badge */}
                <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">Verified Specimen Benchmark</span>
                    <span className="text-slate-300">•</span>
                    <span className="font-mono text-slate-500 text-[11px]">CEY-2026-0847</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700 text-[11px] border border-emerald-200">
                    Rule Engine v4.2
                  </span>
                </div>

                {/* Real Photographic Showcase */}
                <div className="relative my-3 h-56 overflow-hidden rounded-xl bg-slate-900">
                  <Image
                    src="/images/gemstones/ceylon-blue-sapphire.jpg"
                    alt="Natural Ceylon Royal Blue Sapphire specimen"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-md bg-slate-900/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white border border-slate-700/60">
                      Corundum • Natural Blue Sapphire
                    </span>
                    <span className="rounded-md bg-blue-600/90 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                      2.45 ct
                    </span>
                  </div>
                </div>

                {/* Real 4C Scoring Bars */}
                <div className="space-y-2.5 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-500">COLOR QUALITY</span>
                      <span className="text-slate-900">Royal Blue • Tone 6 • Vivid (8.8/10)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full transition-all duration-700" style={{ width: "88%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-500">CLARITY PURITY</span>
                      <span className="text-slate-900">Eye-clean • Loupe Minor (8.5/10)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full transition-all duration-700" style={{ width: "85%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-500">CUT PROPORTIONS</span>
                      <span className="text-slate-900">Depth 64.2% • Excellent Symmetry (8.2/10)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full transition-all duration-700" style={{ width: "82%" }}></div>
                    </div>
                  </div>
                </div>

                {/* Valuation Suggestion Footer */}
                <div className="mt-4 rounded-xl bg-[#0B1530] p-4 text-white flex items-center justify-between shadow-xs">
                  <div>
                    <p className="text-[10px] tracking-wider font-semibold text-slate-400 uppercase">
                      INDICATIVE WHOLESALE BENCHMARK
                    </p>
                    <p className="text-lg font-bold tracking-tight text-white mt-0.5">
                      LKR 1,480,000 – 1,650,000
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-md bg-blue-950 px-2.5 py-1 text-[11px] font-medium text-blue-300 border border-blue-800">
                      ±10% Confidence
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">Sri Lankan B2B</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE FEATURES: THE 4CS EVALUATION FRAMEWORK */}
      <section id="framework" className="py-16 sm:py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              THE 4CS FRAMEWORK
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Objective, Multi-Factor Gemstone Evaluation
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every specimen is evaluated across four international gemmological dimensions using calibrated parameters specific to Sri Lankan corundum varieties.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Color Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full mb-5 rounded-xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/gemstones/ceylon-blue-sapphire.jpg"
                    alt="Blue Sapphire Color Analysis"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-blue-900/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Color (40% Weight)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Color Grade</h3>
                <p className="mt-1 text-xs font-semibold text-blue-600">
                  Hue • Tone (1-9) • Saturation • Zoning
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Evaluates primary hue purity, darkness/lightness tone scale, vivid chromatic intensity, and face-up distribution uniformity.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Variety-guarded hue catalogs</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> GIA-aligned 1–9 tone scale</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Saturation multiplier scoring</li>
              </ul>
            </div>

            {/* Clarity Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full mb-5 rounded-xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/gemstones/padparadscha-sapphire.jpg"
                    alt="Padparadscha Clarity Inspection"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-emerald-900/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Clarity (25% Weight)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Clarity & Inclusions</h3>
                <p className="mt-1 text-xs font-semibold text-emerald-600">
                  Naked Eye • 10x Loupe • Transparency
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Distinguishes naked-eye visibility from microscopic magnification, logging internal silk, feathers, needles, and diaphaneity.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Dual-stage loupe protocol</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Inclusion location mapping</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Preserves transparency separately</li>
              </ul>
            </div>

            {/* Cut Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full mb-5 rounded-xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/gemstones/ceylon-ruby.jpg"
                    alt="Ceylon Ruby Cut Proportions"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-indigo-900/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Cut (20% Weight)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Cut & Symmetry</h3>
                <p className="mt-1 text-xs font-semibold text-indigo-600">
                  Proportions • L/W Ratio • Windowing
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Calculates length-to-width ratio, depth percentage, brilliance extinction, facet symmetry, and bulging penalties from exact mm measurements.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Automatic depth % calculation</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Light leakage & windowing checks</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Shape-specific ideal thresholds</li>
              </ul>
            </div>

            {/* Carat Weight Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full mb-5 rounded-xl overflow-hidden bg-slate-900">
                  <Image
                    src="/images/gemstones/yellow-sapphire.jpg"
                    alt="Yellow Sapphire Weight & Proportion"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-amber-900/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Carat (15% Weight)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Carat Weight</h3>
                <p className="mt-1 text-xs font-semibold text-amber-600">
                  Weight Tiers • Rarity Curve • Per-Carat Basis
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  Evaluates the gemstone weight against non-linear natural rarity curves, applying progressive premiums for stones exceeding key tier thresholds.
                </p>
              </div>
              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Calibrated per-carat normalization</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Natural rarity step curves</li>
                <li className="flex items-center gap-1.5"><span className="text-emerald-500 font-bold">✓</span> Weight vs spread verification</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              THE WORKFLOW
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How It Works: Step-by-Step Evaluation
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From raw physical inspection to a verifiable, tamper-evident valuation report in five deterministic stages.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">
            {[
              {
                step: "01",
                title: "Gemstone Input",
                desc: "Select variety, natural vs lab status, shape, and attach high-resolution reference photography.",
                icon: "💎",
              },
              {
                step: "02",
                title: "4Cs Assessment",
                desc: "Record exact millimeter dimensions, carat weight, face-up color coordinates, and inclusion severity.",
                icon: "🔬",
              },
              {
                step: "03",
                title: "Deterministic Scoring",
                desc: "The rule engine computes independent 1–10 scores for Color, Clarity, Cut, and Carat with penalty factors.",
                icon: "📊",
              },
              {
                step: "04",
                title: "Market Matching",
                desc: "Correlates observations with reviewed wholesale trades and retail listings, converted via dated CBSL exchange rates.",
                icon: "🏛️",
              },
              {
                step: "05",
                title: "Valuation Report",
                desc: "Issues an explainable price range, recommendation audit, and 2-page publication-grade PDF report.",
                icon: "📑",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-extrabold text-blue-600">
                    {item.step}
                  </span>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
            >
              Learn more about our methodology and research framework
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. GEMSTONE VIDEO SHOWCASE */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-blue-50/60 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-blue-100 bg-slate-950 p-2 shadow-[0_28px_80px_-36px_rgba(30,64,175,0.5)]">
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-900">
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
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-500" aria-hidden="true" /> See the craft behind the cut
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Every facet tells part of the story.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Watch a sapphire take shape through the faceting process. Open 4Cs helps record the finished stone’s color, clarity, cut, and carat details in one guided evaluation.
            </p>
            <a
              href="https://www.youtube.com/watch?v=KpZ4VQ9cExw"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:gap-3 hover:text-blue-900"
            >
              Watch on YouTube
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* 5. SUPPORTING INFORMATION & EVIDENCE HIGHLIGHTS */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-bold mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Dual-Market Evidence Isolation</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Wholesale completed sales and retail asking listings are strictly isolated. Retail asking prices never synthesize wholesale estimates without verified transaction data.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 font-bold mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Central Bank Currency Normalization</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Market observations recorded in foreign currencies (INR, USD) are converted into Sri Lankan Rupees (LKR) using dated Central Bank of Sri Lanka (CBSL) rates with preserved market origins.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 font-bold mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Immutable Historical Traceability</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Evaluations lock input snapshots, rule versions, and comparable references at generation time. Reopening historical reports preserves exact historical pricing without drift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section id="evaluation" className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-radial from-slate-900 to-[#0A1128] text-white p-8 sm:p-12 shadow-2xl border border-slate-800 text-center space-y-6">
            <span className="inline-flex rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-semibold text-blue-300 border border-blue-400/30">
              Interactive Gemstone Assessment
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Evaluate Your Specimen?
            </h2>

            <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
              Step through our structured multi-factor evaluation wizard to record color, clarity, cut proportions, and weight. Generate instant explainable scores and transparent valuation benchmarks.
            </p>

            {/* Dynamic CTA that changes based on authentication & draft presence */}
            <StartEvaluationCTA variant="banner" />

            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-400 border-t border-slate-800">
              <span>✓ 5-Stage Guided Workflow</span>
              <span>✓ Auto-Saves Session Drafts</span>
              <span>✓ PDF Audit Trail Included</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
