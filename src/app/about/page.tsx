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
    src: "/images/editorial/faceted-bench-srilanka.jpg",
    title: "Gemstone education",
    description:
      "The Gemstone Guide explains gemstone varieties, identification, and the principles behind the 4Cs.",
  },
  {
    src: "/images/gemstones/ceylon-blue-sapphire.jpg",
    title: "The 4Cs framework",
    description:
      "Open 4Cs shows how color, clarity, cut, and carat weight contribute to a gemstone evaluation.",
  },
  {
    src: "/images/editorial/corundum-assortment.jpg",
    title: "Sri Lankan gemstones",
    description:
      "The project covers selected corundum varieties, including blue sapphire, padparadscha sapphire, and ruby.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FAF8F4] text-[#121824]">
      {/* 1. EDITORIAL MASTHEAD HERO (Light Parchment Contrast vs Home's Dark Hero) */}
      <section className="border-b border-[#E4DDD1] bg-[#FAF8F4] py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="animate-atelier-rise space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#B8532E] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#B8532E]">
                Individual Software Engineering &amp; Gemmological Research Project
              </div>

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
          </div>
        </div>
      </section>

      {/* 2. Get to know CAGS Section */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E4DDD1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 relative">
              <div className="relative h-72 sm:h-84 overflow-hidden rounded-2xl border border-[#E4DDD1] bg-[#0E1A2B] shadow-lg">
                <Image
                  src="/images/editorial/CAGS Group.jpg"
                  alt="CAGS Group"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-fit transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#183B74]">
                Origin 
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A2B]">
                Get to know CAGS
              </h2>
              <p className="text-base leading-relaxed text-[#475162]">
                Based in Malabe, CAGS combines classroom teaching with practical
                gemstone examination. Students learn to identify stones, use
                gem-testing instruments, and understand how gemstones are assessed
                in the trade.
              </p>
              

              <div className="pt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Our founder</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    CAGS was founded by Umesh Wariyapperuma, a gemmologist with qualifications from British and German gemmological associations and experience in gemstone testing and trading.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Courses and training</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    The academy offers courses in trading gemmology, gem cutting, Geuda heat treatment, and computer-aided jewellery design.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DDD1] bg-[#FAF8F4] p-4">
                  <h3 className="text-sm font-bold text-[#0E1A2B]">Hands-on gem laboratory</h3>
                  <p className="mt-1.5 text-xs text-[#5B6474] leading-relaxed">
                    Students examine natural and synthetic specimens using microscopes, refractometers, and UV testing equipment. They learn to observe features such as inclusions and compare properties that help identify gemstones.
                  </p>
                </div>
              </div>
              <div className="allign-center flex justify-start lg:justify-start">
                <a
                  href="https://cags.lk/"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
                >
                  Visit the official CAGS website
                  <ArrowRight aria-hidden="true" className="h-4 w-4 " />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What we focus on */}
      <section className="bg-[#F3F3F2] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-4xl font-bold leading-tight tracking-tight text-[#102C62] sm:text-5xl lg:mb-10">
            What we focus on
          </h2>

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {referenceGallery.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-[18px] border border-[#D7E0E8] bg-white shadow-[0_1px_2px_rgba(14,26,43,0.06)]"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#E7ECF1] sm:h-64 md:h-56 lg:h-64">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 33vw, 400px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-7 py-6 sm:px-8 lg:px-9 lg:py-7">
                  <h3 className="font-display text-2xl font-bold leading-tight text-[#102C62] sm:text-[26px] lg:text-[30px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[#475162] sm:text-base lg:text-[17px]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}