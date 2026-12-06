"use client";

import { FormEvent, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function safeRedirectPath(target: string | null): string {
  if (!target) return "/dashboard";
  if (target.startsWith("/") && !target.startsWith("//") && !target.startsWith("/\\")) {
    return target;
  }
  return "/dashboard";
}

function LoginForm() {
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showContactAdmin, setShowContactAdmin] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (!response.ok) {
        setError("Login succeeded, but your account session could not be confirmed. Please try again.");
        return;
      }

      const data = await response.json();
      const callback = searchParams.get("callbackUrl") || searchParams.get("returnUrl") || searchParams.get("redirect");
      const isAdmin = data.user?.role === "CAGS_ADMIN" || data.user?.role === "ADMIN";
      const destination = isAdmin ? "/admin/dashboard" : safeRedirectPath(callback);
      window.location.replace(destination);
    } catch {
      setError("An error occurred during login. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#FAF8F4] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-12 border border-[#E4DDD1] min-h-[580px]">
        {/* Left Column: Form Panel */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-7">
              <div className="w-9 h-9 rounded-xl border border-[#E5C271]/30 bg-[#0E1A2B] flex items-center justify-center text-[#E5C271]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12l4 5-10 11L2 9l4-5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-[#0E1A2B] text-xl leading-none block">
                  Open 4Cs
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#5B6474] uppercase block mt-1">
                  Ceylon Appraisal Studio
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1A2B] tracking-tight">
                Sign in to your workbench
              </h1>
              <p className="text-sm text-[#5B6474] mt-1.5">
                Access saved 4Cs assessments, market comparables, and PDF report downloads.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nimal@traders.lk"
                  required
                  className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC]"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 pr-10 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B6474] hover:text-[#0E1A2B] cursor-pointer"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.046 10.046 0 012.122-.363c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-3.269 1.126a3.001 3.001 0 01-4.243-4.243m4.243 4.243L3 3l18 18" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-[#475162] font-medium select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[#D6CEC0] text-[#183B74] focus:ring-[#183B74]"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowContactAdmin(true)}
                  className="font-semibold text-[#183B74] hover:underline transition cursor-pointer"
                >
                  Contact administrator
                </button>
              </div>

              {showContactAdmin && (
                <div className="rounded-xl border border-[#183B74]/25 bg-[#EDF2FA] p-4 space-y-1.5 text-xs text-[#0E1A2B]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Account Assistance</span>
                    <button
                      type="button"
                      onClick={() => setShowContactAdmin(false)}
                      className="text-[#5B6474] hover:text-[#0E1A2B] font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="leading-relaxed text-[#3B4252]">
                    To keep accounts secure, password resets are handled by an administrator. Contact <strong>admin@open4cs.local</strong> with your registered email.
                  </p>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-[#8B1D3B]/30 bg-[#FBECEF] p-3 text-xs text-[#8B1D3B]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0E1A2B] hover:bg-[#183B74] text-white font-semibold py-3 rounded-xl shadow-sm text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2 cursor-pointer"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <div className="text-center text-xs sm:text-sm text-[#5B6474] mt-5">
              New to Open 4Cs?{" "}
              <Link href="/register" className="font-semibold text-[#183B74] hover:underline">
                Create Account
              </Link>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-[#FBF5E6] border border-[#E5C271]/50 p-3 text-[11px] leading-relaxed text-[#7A5915]">
            Benchmark ranges are decision-support estimates based on recorded rules and reviewed comparables—not laboratory certificates.
          </div>
        </div>

        {/* Right Column: Editorial Photographic Panel */}
        <div className="lg:col-span-6 relative hidden lg:flex flex-col justify-end bg-[#0E1A2B] text-white overflow-hidden">
          <Image
            src="/images/editorial/ceylon-sapphire-ring.jpg"
            alt="Natural Ceylon sapphire specimen in 18kt gold setting"
            fill
            sizes="520px"
            className="object-cover opacity-85"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B] via-[#0E1A2B]/55 to-transparent" />

          <div className="relative z-10 p-10 space-y-4">
            <span className="inline-block border-l-2 border-[#E5C271] pl-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C271]">
              Rule-Based · Auditable · Transparent
            </span>
            <h2 className="font-display text-2xl font-bold text-white leading-snug">
              Every evaluation traces directly back to published 4Cs weights and verified market evidence.
            </h2>
            <p className="text-xs text-[#C5CEDB]">
              Deterministic Rule v4.2 · Central Bank of Sri Lanka (CBSL) FX Normalization
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center text-[#5B6474]">Loading sign in...</div>}>
      <LoginForm />
    </Suspense>
  );
}
