"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserState {
  name: string;
  email: string;
  role: string;
  category: string;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserState | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch("/api/auth/me");
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [pathname]);

  useEffect(() => {
    if (!showLoginPrompt) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setShowLoginPrompt(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showLoginPrompt]);

  const isGuideRoute = pathname?.startsWith("/guide") || pathname?.startsWith("/learn");

  if (
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/evaluate") ||
    pathname?.startsWith("/evaluations") ||
    pathname?.startsWith("/history") ||
    pathname?.startsWith("/compare") ||
    pathname?.startsWith("/catalogue") ||
    pathname?.startsWith("/settings") ||
    (isGuideRoute && Boolean(user))
  ) {
    return null;
  }

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) return;
      setUser(null);
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      // ignore
    }
  }

  async function handleNewEvaluation() {
    setMenuOpen(false);

    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (response.ok) {
        router.push("/evaluate/gemstone");
        return;
      }
    } catch {
      // Fail closed: if authentication cannot be checked, ask the visitor to sign in.
    }

    setShowLoginPrompt(true);
  }

  const navLinkClass = (active: boolean) =>
    `relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg ${
      active
        ? "text-[#183B74] bg-[#EDF2FA] font-semibold"
        : "text-[#3B4252] hover:text-[#0E1A2B] hover:bg-[#F4F0E8]"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E4DDD1] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Mark */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#183B74]/20 bg-[#0E1A2B] text-white shadow-xs transition-transform duration-200 group-hover:scale-[1.03]">
              <svg
                className="h-5 w-5 text-[#E5C271]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.7}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20M8.5 4l-2 5 5.5 11 5.5-11-2-5" />
              </svg>
            </div>

            <div>
              <p className="font-display text-xl font-bold tracking-tight text-[#0E1A2B] leading-none">
                Open 4Cs
              </p>
              <p className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5B6474] sm:block mt-1">
                Ceylon Gem Appraisal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            <button
              type="button"
              onClick={handleNewEvaluation}
              className={`${navLinkClass(false)} cursor-pointer`}
            >
              New Evaluation
            </button>

            <Link
              href="/guide"
              className={navLinkClass(pathname === "/guide" || pathname === "/learn")}
            >
              Gemstone Guide
            </Link>

            <Link
              href="/about"
              className={navLinkClass(pathname === "/about")}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={navLinkClass(pathname === "/contact")}
            >
              Contact
            </Link>

            {user?.role === "USER" && (
              <Link href="/dashboard" className={navLinkClass(pathname === "/dashboard")}>
                Dashboard
              </Link>
            )}

            {user && (
              <Link
                href="/evaluations"
                className={navLinkClass(pathname === "/dashboard" || pathname?.startsWith("/evaluations") || false)}
              >
                My Evaluations
              </Link>
            )}

            {user?.role === "CAGS_ADMIN" && (
              <Link
                href="/admin"
                className={`rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  pathname?.startsWith("/admin")
                    ? "bg-[#9A7222] text-white"
                    : "border border-[#9A7222]/30 bg-[#FBF5E6] text-[#7A5915] hover:bg-[#F5E9C9]"
                }`}
              >
                Admin
              </Link>
            )}

            {!loading && (
              <>
                {user ? (
                  <div className="ml-2 flex items-center gap-3 border-l border-[#E4DDD1] pl-3">
                    <Link href="/dashboard" className="text-right group">
                      <p className="text-xs font-semibold text-[#0E1A2B] leading-tight group-hover:text-[#183B74]">
                        {user.name}
                      </p>
                      <span className="mt-0.5 inline-block rounded bg-[#EDF2FA] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#183B74]">
                        {user.category}
                      </span>
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="rounded-lg border border-[#D6CEC0] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B4252] transition hover:bg-[#F4F0E8] hover:text-[#0E1A2B] cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="ml-2 flex items-center gap-2 border-l border-[#E4DDD1] pl-3">
                    <Link
                      href="/login"
                      className="rounded-lg border border-[#D6CEC0] bg-white px-4 py-2 text-sm font-semibold text-[#0E1A2B] transition hover:bg-[#F4F0E8]"
                    >
                      Login
                    </Link>

                    <Link
                      href="/register"
                      className="rounded-lg bg-[#0E1A2B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#183B74] shadow-xs"
                    >
                      Create Account
                    </Link>
                  </div>
                )}
              </>
            )}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6CEC0] bg-white text-[#0E1A2B] hover:bg-[#F4F0E8] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="text-xl leading-none">
              {menuOpen ? "×" : "☰"}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {menuOpen && (
          <div className="border-t border-[#E4DDD1] bg-[#FAF8F4] md:hidden">
            <nav className="mx-auto max-w-6xl space-y-1.5 px-4 py-4">
              <button
                type="button"
                onClick={handleNewEvaluation}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
              >
                New Evaluation
              </button>

              <Link
                href="/guide"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
              >
                Gemstone Guide
              </Link>

              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
              >
                About Open 4Cs
              </Link>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
              >
                Contact
              </Link>

              {user?.role === "USER" && (
                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
                >
                  Dashboard
                </Link>
              )}

              {user && (
                <Link
                  href="/evaluations"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#0E1A2B] hover:bg-[#EFE9DC]"
                >
                  My Evaluations &amp; History
                </Link>
              )}

              {user?.role === "CAGS_ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl bg-[#FBF5E6] border border-[#9A7222]/30 px-4 py-3 text-sm font-semibold text-[#7A5915]"
                >
                  Admin Dashboard
                </Link>
              )}

              {user ? (
                <div className="mt-3 border-t border-[#E4DDD1] pt-4">
                  <div className="rounded-xl border border-[#E4DDD1] bg-white p-4">
                    <p className="font-semibold text-[#0E1A2B]">{user.name}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-wider text-[#5B6474]">{user.category}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-3 w-full rounded-xl border border-[#D6CEC0] bg-white px-4 py-3 text-left text-sm font-semibold text-[#0E1A2B] hover:bg-[#F4F0E8]"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="mt-3 grid gap-2.5 border-t border-[#E4DDD1] pt-4">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-[#D6CEC0] bg-white px-4 py-3 text-center text-sm font-semibold text-[#0E1A2B] hover:bg-[#F4F0E8]"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl bg-[#0E1A2B] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#183B74]"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>

      {showLoginPrompt && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E1A2B]/65 px-4 py-8 backdrop-blur-xs"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowLoginPrompt(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-evaluation-login-title"
            aria-describedby="new-evaluation-login-description"
            className="relative w-full max-w-md rounded-2xl border border-[#E4DDD1] bg-[#FAF8F4] p-7 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setShowLoginPrompt(false)}
              aria-label="Close sign-in message"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#5B6474] transition hover:bg-[#EFE9DC] hover:text-[#0E1A2B]"
            >
              ×
            </button>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#183B74]/20 bg-[#EDF2FA] text-[#183B74]">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 8a3 3 0 10-6 0v3m-2 0h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2z" />
              </svg>
            </div>
            <h2 id="new-evaluation-login-title" className="font-display text-2xl font-bold tracking-tight text-[#0E1A2B]">
              Please log in first
            </h2>
            <p id="new-evaluation-login-description" className="mt-2 text-sm leading-relaxed text-[#5B6474]">
              Sign in to your Open 4Cs account to save drafts, run calibrated 4Cs scoring, and generate PDF reports.
            </p>
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowLoginPrompt(false)}
                className="rounded-xl border border-[#D6CEC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#3B4252] transition hover:bg-[#F4F0E8]"
              >
                Cancel
              </button>
              <Link
                href="/evaluate/gemstone"
                onClick={() => setShowLoginPrompt(false)}
                className="rounded-xl bg-[#0E1A2B] px-5 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-[#183B74] focus:outline-none focus:ring-2 focus:ring-[#183B74] focus:ring-offset-2"
              >
                Go to login
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
