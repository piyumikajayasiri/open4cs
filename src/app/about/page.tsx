import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Gem, ShieldCheck, Cpu, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "About Open 4Cs | Gemstone Evaluation System",
  description:
    "Learn about the Open 4Cs gemstone evaluation project, its research background, 4Cs scoring methodology, and market evidence workflow.",
};

const evaluationPillars = [
  {
    title: "1. Calibrated Physical Inputs",
    description:
      "Evaluates stones using exact millimeter measurements, carat weight, face-up color coordinates, loupe inclusion severity, and declared treatment.",
    Icon: Gem,
  },
  {
    title: "2. Deterministic 4Cs Scoring",
    description:
      "Applies mathematically weighted algorithms (Color 40%, Clarity 25%, Cut 20%, Carat 15%) defined in transparent, published rule versions.",
    Icon: Cpu,
  },
  {
    title: "3. Dual-Market Isolation",
    description:
      "Keeps verified wholesale B2B transactions strictly separated from retail dealer asking prices, preventing false wholesale synthesis.",
    Icon: Scale,
  },
  {
    title: "4. CBSL Currency Normalization",
    description:
      "Converts overseas listings (INR, USD) into Sri Lankan Rupees (LKR) using dated exchange rates from the Central Bank of Sri Lanka.",
    Icon: ShieldCheck,
  },
  {
    title: "5. Comprehensive Audit Report",
    description:
      "Issues publication-ready 2-page PDF assessment reports detailing sub-scores, comparable references, and clear legal disclaimers.",
    Icon: BookOpen,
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
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 shadow-2xs transition hover:bg-slate-50"
                >
                  Browse Gemstone Guide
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
                    sizes="(max-width: 768px) 100vw, 400px"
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

      {/* Purpose & Origin Section */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="about-purpose-layout grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                ORIGIN &amp; PURPOSE
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Why Open 4Cs Was Created
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                In traditional gemstone markets, pricing and quality assessment frequently occur behind closed doors, relying on informal dealer consensus that is difficult for students, novice gemmologists, and collectors to verify.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Open 4Cs was engineered as an individual software engineering project to provide an open, structured alternative. By implementing standardized 4Cs evaluation algorithms and connecting them to reviewed market evidence, the platform ensures that every valuation is reproducible and traceable to published rules.
              </p>
            </div>

            <div className="about-purpose-art relative mx-auto w-full max-w-[30rem]">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-100 via-white to-cyan-100" aria-hidden="true" />
              <div className="relative h-[19rem] overflow-hidden rounded-[1.75rem] border border-white shadow-2xl sm:h-[22rem]">
                <Image
                  src="/images/gemstones/padparadscha-sapphire.jpg"
                  alt="Pinkish-orange Ceylon padparadscha sapphire"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">A Sri Lankan treasure</p>
                  <p className="mt-1 text-xl font-bold">Color, made visible.</p>
                </div>
              </div>
              <div className="about-purpose-inset absolute -bottom-5 -left-3 h-28 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:-left-6 sm:h-36 sm:w-36">
                <Image
                  src="/images/gemstones/ceylon-ruby.jpg"
                  alt="Ceylon ruby gemstone detail"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -right-2 top-5 rounded-full border border-blue-100 bg-white/90 px-4 py-2 text-xs font-bold text-blue-800 shadow-lg backdrop-blur sm:-right-5">
                Ceylon corundum
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="about-purpose-card rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-bold text-slate-900">Educational Transparency</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Empowers gemmology students and collectors to understand how specific attributes—such as tone depth, inclusion location, and pavilion windowing—quantitatively influence value.
              </p>
            </div>

            <div className="about-purpose-card rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-bold text-slate-900">Sri Lankan Corundum Focus</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tailored specifically for Sri Lankan origin blue sapphires, padparadscha, and rubies, accounting for regional thermal treatments and characteristic Silk inclusion patterns.
              </p>
            </div>

            <div className="about-purpose-card rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-base font-bold text-slate-900">Data Integrity &amp; Safety</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Prevents data hallucinations by requiring minimum comparable evidence thresholds (LOOCV verified) and surfacing explicit evidence-gap notices when samples are insufficient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 5-Step Evaluation Workflow */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              METHODOLOGY
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900">
              The End-to-End Evaluation Workflow
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Open 4Cs executes a deterministic pipeline that ensures identical inputs always produce identical results.
            </p>
          </div>

          <div className="about-pillar-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {evaluationPillars.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="about-pillar-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600 mb-4">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ))}

            {/* Final Highlight Card */}
            <article className="about-pillar-card flex flex-col justify-between rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
              <div>
                <span className="inline-block rounded-md bg-blue-100 text-blue-700 font-semibold px-2.5 py-1 text-xs mb-3">
                  Verification &amp; Governance
                </span>
                <h3 className="font-bold text-slate-900 text-base">Immutable Audit History</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  Every completed evaluation stores a cryptographically verifiable assessment snapshot and unique collision-resistant identifier (e.g. CEY-8AD0A76F) for permanent tamper-evident verification.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-blue-100">
                <Link href="/evaluate/gemstone" className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1">
                  Try the evaluation workflow <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Visual Specimen Showcase & Photographic Attribution */}
      <section className="about-gallery-section border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              PHOTOGRAPHIC REFERENCES
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900">
              Verified Gemstone Specimens
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Visual assets in Open 4Cs are authentic permitted-reuse photographic specimens used for variety color reference, facet inspection, and proportions education.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="relative h-44 w-full bg-slate-900">
                <Image
                  src="/images/gemstones/ceylon-blue-sapphire.jpg"
                  alt="Ceylon Blue Sapphire"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 text-sm">Royal Blue Sapphire</h4>
                <p className="text-xs text-slate-500 mt-1">2.45 ct • Sri Lanka • Corundum</p>
                <p className="text-[11px] text-slate-400 mt-2">Source: Unsplash Open License</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="relative h-44 w-full bg-slate-900">
                <Image
                  src="/images/gemstones/padparadscha-sapphire.jpg"
                  alt="Padparadscha Sapphire"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 text-sm">Padparadscha Sapphire</h4>
                <p className="text-xs text-slate-500 mt-1">1.85 ct • Sri Lanka • Pinkish-Orange</p>
                <p className="text-[11px] text-slate-400 mt-2">Source: Unsplash Open License</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="relative h-44 w-full bg-slate-900">
                <Image
                  src="/images/gemstones/ceylon-ruby.jpg"
                  alt="Ceylon Ruby"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 text-sm">Ceylon Natural Ruby</h4>
                <p className="text-xs text-slate-500 mt-1">1.50 ct • Sri Lanka • Pigeon Blood</p>
                <p className="text-[11px] text-slate-400 mt-2">Source: Unsplash Open License</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
              <div className="relative h-44 w-full bg-slate-900">
                <Image
                  src="/images/gemstones/yellow-sapphire.jpg"
                  alt="Yellow Sapphire"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 text-sm">Canary Yellow Sapphire</h4>
                <p className="text-xs text-slate-500 mt-1">3.10 ct • Sri Lanka • Golden Yellow</p>
                <p className="text-[11px] text-slate-400 mt-2">Source: Unsplash Open License</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope, Transparency & Academic Integrity Notice */}
      <section className="py-14 sm:py-18 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xs">
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Academic Integrity &amp; Analytical Limitations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Open 4Cs outputs are decision-support estimates intended for education, student training, and market intelligence. While the system adheres to strict mathematical scoring and verified market benchmarks, an automated software evaluation cannot substitute for physical laboratory spectrometry, refractive index immersion testing, or formal gemmological certification by accredited gem laboratories.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
              <span>• Individual Software Engineering Research Project</span>
              <span>• Non-Binding Indicative Benchmarks</span>
              <span>• Central Bank of Sri Lanka (CBSL) Normalized Rates</span>
            </div>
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