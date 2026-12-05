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
    <main className="bg-[#F8FAFC] text-slate-900">
      <section
        className="border-b border-slate-200 bg-cover bg-center lg:min-h-dvh py-12 lg:py-20"
        style={{
          backgroundImage:
            "linear-gradient(110deg, rgba(248, 250, 252, 0.89) 0%, rgba(248, 250, 252, 0.32) 45%, rgba(11, 21, 48, 0.5) 100%), url('/images/gemstones/Sri Lankan Sapphire Evaluation Lab.png')",
        }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              About Us
            </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed ">
                The Ceylon Academy of Gemmological Science (CAGS) offers practical <br /> gemmology training for students, enthusiasts, and trade professionals <br /> in Sri Lanka.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1530] px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-slate-800"
                >
                  Contact Us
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

            {/* Specimen Visual Card */}
            {/* <div className="about-feature lg:col-span-5">
              <div className="relative rounded-[1.75rem] border border-white/80 bg-white/85 p-4 shadow-[0_28px_80px_-30px_rgba(30,64,175,0.4)] backdrop-blur sm:p-5">
                <div className="about-feature-photo relative mb-4 h-72 w-full overflow-hidden rounded-2xl bg-slate-900">
                  <Image
                    src="/images/gemstones/Ceylon Sapphire Gem Evaluation.png"
                    alt="Natural Ceylon Royal Blue Sapphire specimen"
                    fill
                    sizes="(max-width: 1024px) 66vw, 420px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="text-xs text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700">The Open 4Cs project</p>
                  <p className="leading-relaxed">
                    Open 4Cs is an educational tool for evaluating gemstones and exploring indicative wholesale price ranges. It shows how your observations contribute to the evaluation score.
                  </p>
                </div>
              </div>
            </div> */}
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
// import type { Metadata } from "next";
// import Link from "next/link";
// import { ArrowRight, BookOpen, Gem, Globe2 } from "lucide-react";

// export const metadata: Metadata = {
//   title: "About Us | Open 4Cs",
//   description:
//     "Learn about the Ceylon Academy of Gemmological Science (CAGS), its courses and facilities, and the Open 4Cs project.",
// };

// const academyDetails = [
//   {
//     title: "Our founder",
//     description:
//       "CAGS was founded by Umesh Wariyapperuma, a gemmologist with qualifications from British and German gemmological associations and experience in gemstone testing and trading.",
//   },
//   {
//     title: "Courses and training",
//     description:
//       "The academy offers courses in trading gemmology, gem cutting, Geuda heat treatment, and computer-aided jewellery design.",
//   },
//   {
//     title: "Hands-on gem laboratory",
//     description:
//       "Students examine natural and synthetic specimens using microscopes, refractometers, and UV testing equipment. They learn to observe features such as inclusions and compare properties that help identify gemstones.",
//   },
// ];

// const focusAreas = [
//   {
//     title: "Gemstone education",
//     description:
//       "The Gemstone Guide explains gemstone varieties, identification, and the principles behind the 4Cs.",
//     Icon: BookOpen,
//   },
//   {
//     title: "The 4Cs framework",
//     description:
//       "Open 4Cs shows how color, clarity, cut, and carat weight contribute to a gemstone evaluation.",
//     Icon: Gem,
//   },
//   {
//     title: "Sri Lankan gemstones",
//     description:
//       "The project covers selected corundum varieties, including blue sapphire, padparadscha sapphire, and ruby.",
//     Icon: Globe2,
//   },
// ];

// export default function AboutPage() {
//   return (
//     <main className="bg-[#F8FAFC] text-slate-900">
//       <section
//         className="border-b border-slate-200 bg-cover bg-center lg:h-100vh py-12 lg:py-20"
//         style={{
//           backgroundImage:
//             "linear-gradient(110deg, rgba(248, 250, 252, 0.96) 0%, rgba(248, 250, 252, 0.88) 45%, rgba(11, 21, 48, 0.5) 100%), url('/images/gemstones/ceylon-blue-sapphire.jpg')",
//         }}
//       >
//         <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
//           <div className="space-y-6 lg:col-span-7">
//             <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
//               About Us
//             </h1>

//             <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
//               The Ceylon Academy of Gemmological Science (CAGS) offers
//               practical gemmology training for students, enthusiasts, and
//               trade professionals in Sri Lanka.
//             </p>

//             <Link
//               href="/contact"
//               className="inline-flex items-center gap-2 rounded-xl bg-[#0B1530] px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-slate-800"
//             >
//               Contact Us
//               <ArrowRight aria-hidden="true" className="h-4 w-4" />
//             </Link>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
//             <h2 className="text-xl font-bold tracking-tight">
//               The Open 4Cs project
//             </h2>

//             <p className="mt-2 leading-relaxed text-slate-600">
//               Open 4Cs is an educational tool for evaluating gemstones and
//               exploring indicative wholesale price ranges. It shows how your
//               observations contribute to the evaluation score.
//             </p>

//             <Link
//               href="/guide"
//               className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
//             >
//               Read the Gemstone Guide
//               <ArrowRight aria-hidden="true" className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       <section
//         aria-labelledby="cags-heading"
//         className="border-b border-slate-200 bg-white"
//       >
//         <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
//           <h2
//             id="cags-heading"
//             className="text-3xl font-extrabold tracking-tight"
//           >
//             Get to know CAGS
//           </h2>

//           <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
//             Based in Malabe, CAGS combines classroom teaching with practical
//             gemstone examination. Students learn to identify stones, use
//             gem-testing instruments, and understand how gemstones are assessed
//             in the trade.
//           </p>

//           <div className="mt-6 grid gap-4 md:grid-cols-3">
//             {academyDetails.map(({ title, description }) => (
//               <article
//                 key={title}
//                 className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
//               >
//                 <h3 className="font-bold">{title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-slate-600">
//                   {description}
//                 </p>
//               </article>
//             ))}
//           </div>

//           <a
//             href="https://cags.lk/"
//             className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
//           >
//             Visit the official CAGS website
//             <ArrowRight aria-hidden="true" className="h-4 w-4" />
//           </a>
//         </div>
//       </section>

//       <section
//         aria-labelledby="focus-heading"
//         className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
//       >
//         <h2
//           id="focus-heading"
//           className="text-3xl font-extrabold tracking-tight"
//         >
//           What we focus on
//         </h2>

//         <div className="mt-6 grid gap-4 md:grid-cols-3">
//           {focusAreas.map(({ title, description, Icon }) => (
//             <article
//               key={title}
//               className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
//             >
//               <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
//                 <Icon aria-hidden="true" className="h-5 w-5" />
//               </div>
//               <h3 className="mt-4 font-bold">{title}</h3>
//               <p className="mt-2 text-sm leading-relaxed text-slate-600">
//                 {description}
//               </p>
//             </article>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }