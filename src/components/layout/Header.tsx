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

  if (
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/evaluate") ||
    pathname?.startsWith("/evaluations") ||
    pathname?.startsWith("/history") ||
    pathname?.startsWith("/compare") ||
    pathname?.startsWith("/catalogue") ||
    pathname?.startsWith("/settings") ||
    pathname?.startsWith("/guide") ||
    pathname?.startsWith("/learn")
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

  return (
    <>
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-xs">
            4C
          </div>

          <div>
            <p className="font-bold text-slate-900 leading-tight">
              Open 4Cs
            </p>
            <p className="hidden text-xs text-slate-500 sm:block">
              Gemstone Evaluation
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handleNewEvaluation}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              pathname === "/"
                ? "bg-blue-50 text-blue-700 font-semibold"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            } cursor-pointer`}
          >
            New Evaluation
          </button>

          <Link
            href="/guide"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              pathname === "/learn"
                ? "bg-blue-50 text-blue-700 font-semibold"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Gemstone Guide
          </Link>

          {user && (
            <Link
              href="/evaluations"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname === "/dashboard"
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              My Evaluations
            </Link>
          )}

          {user?.role === "CAGS_ADMIN" && (
            <Link
              href="/admin"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname?.startsWith("/admin")
                  ? "bg-amber-100 text-amber-900 font-semibold"
                  : "bg-amber-50 text-amber-800 hover:bg-amber-100"
              }`}
            >
              Admin
            </Link>
          )}

          {!loading && (
            <>
              {user ? (
                <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-900 leading-tight">
                      {user.name}
                    </p>
                    <span className="inline-block text-[10px] uppercase font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                      {user.category}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 hover:text-slate-900 bg-white transition shadow-2xs"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition shadow-xs"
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
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 md:hidden"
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
        <div className="border-t border-slate-200 md:hidden bg-white">
          <nav className="mx-auto max-w-6xl space-y-2 px-5 py-4">
            <button
              type="button"
              onClick={handleNewEvaluation}
              className="block w-full rounded-xl px-4 py-3 text-left font-semibold text-slate-800 hover:bg-slate-100"
            >
              New Evaluation
            </button>

            <Link
              href="/guide"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 font-semibold text-slate-800 hover:bg-slate-100"
            >
              Gemstone Guide
            </Link>

            {user && (
              <Link
                href="/evaluations"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-slate-800 hover:bg-slate-100"
              >
                My Evaluations & History
              </Link>
            )}

            {user?.role === "CAGS_ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100"
              >
                Admin Dashboard
              </Link>
            )}

            {user && (
              <div className="mt-3 border-t border-slate-200 pt-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{user.category}</p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-left font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Sign Out
                </button>
              </div>
            )}

            {!user && (
              <div className="mt-3 grid gap-3 border-t border-slate-200 pt-4">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-3 text-center font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Sign In
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white hover:bg-blue-700"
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 px-4 py-8 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowLoginPrompt(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-evaluation-login-title"
            aria-describedby="new-evaluation-login-description"
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setShowLoginPrompt(false)}
              aria-label="Close sign-in message"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              ×
            </button>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 8a3 3 0 10-6 0v3m-2 0h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2z" />
              </svg>
            </div>
            <h2 id="new-evaluation-login-title" className="text-2xl font-bold tracking-tight text-slate-950">
              Please log in first
            </h2>
            <p id="new-evaluation-login-description" className="mt-2 text-sm leading-relaxed text-slate-600">
              Sign in to your Open 4Cs account to start a gemstone evaluation.
            </p>
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowLoginPrompt(false)}
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <Link
                href="/login?callbackUrl=%2Fevaluate%2Fgemstone"
                onClick={() => setShowLoginPrompt(false)}
                className="rounded-xl bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
