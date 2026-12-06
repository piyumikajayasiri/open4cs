"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Footer() {
  const pathname = usePathname();
  const isGuideRoute = pathname?.startsWith("/guide") || pathname?.startsWith("/learn");
  const [isAuthenticatedOnGuide, setIsAuthenticatedOnGuide] = useState(false);

  useEffect(() => {
    if (!isGuideRoute) return;

    let cancelled = false;
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (!cancelled) {
          setIsAuthenticatedOnGuide(res.ok);
        }
      } catch {
        if (!cancelled) {
          setIsAuthenticatedOnGuide(false);
        }
      }
    }
    checkAuth();

    return () => {
      cancelled = true;
    };
  }, [isGuideRoute, pathname]);

  if (
    pathname?.startsWith("/register") ||
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/evaluate") ||
    pathname?.startsWith("/evaluations") ||
    pathname?.startsWith("/history") ||
    pathname?.startsWith("/compare") ||
    pathname?.startsWith("/catalogue") ||
    pathname?.startsWith("/settings") ||
    (isGuideRoute && isAuthenticatedOnGuide)
  ) {
    return null;
  }

  return (
    <footer className="bg-[#0E1A2B] text-[#E6E2D8] border-t border-[#22324A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 pb-10 border-b border-white/10">
          {/* Brand Manifesto */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5C271]/30 bg-[#13233A] text-white">
                <svg
                  className="h-4 w-4 text-[#E5C271]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20" />
                </svg>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white leading-none">
                  Open 4Cs
                </p>
                <p className="text-[10px] tracking-[0.2em] text-[#9AA6B8] uppercase font-semibold mt-1">
                  Ceylon Corundum Appraisal
                </p>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#A8B2C2]">
              An independent gemmological decision-support platform combining deterministic 4Cs grading with reviewed Sri Lankan and regional market comparables.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C271]">
                Platform
              </p>
              <ul className="space-y-2 text-[#CBD2DE]">
                <li><Link href="/about" className="hover:text-white transition">About Open 4Cs</Link></li>
                <li><Link href="/guide" className="hover:text-white transition">Gemstone Guide</Link></li>
                <li><Link href="/evaluate/gemstone" className="hover:text-white transition">Evaluation Wizard</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact &amp; Academy</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C271]">
                Governance
              </p>
              <ul className="space-y-2 text-[#CBD2DE]">
                <li><Link href="/disclaimer" className="hover:text-white transition">Disclaimer</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition">Terms of Use</Link></li>
                <li><Link href="/login" className="hover:text-white transition">Evaluator Sign In</Link></li>
              </ul>
            </div>
          </div>

          {/* Exchange & Scope Note */}
          <div className="md:col-span-3 space-y-2 text-xs text-[#9AA6B8]">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C271]">
              Decision Support Notice
            </p>
            <p className="leading-relaxed">
              Estimates use reviewed wholesale and retail asking observations normalized via dated CBSL rates. Not a substitute for certified lab testing.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8D99AC]">
          <p>© 2026 Open 4Cs · Gemstone Evaluation &amp; Market Evidence System</p>
          <p className="font-mono-tabular text-[11px] text-[#9AA6B8]">
            Engine Rule v4.2 · Sri Lankan Corundum
          </p>
        </div>
      </div>
    </footer>
  );
}
