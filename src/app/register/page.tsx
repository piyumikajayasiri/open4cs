"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [category, setCategory] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);

  function getPasswordStrength(pass: string) {
    if (!pass) return { score: 0, label: "None", color: "text-[#8D99AC]" };
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score: 1, label: "Weak", color: "text-[#8B1D3B]" };
    if (score === 2) return { score: 2, label: "Fair", color: "text-[#B8532E]" };
    if (score === 3) return { score: 3, label: "Good", color: "text-[#16654B]" };
    return { score: 4, label: "Strong", color: "text-[#16654B] font-semibold" };
  }

  const strength = getPasswordStrength(password);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setError("");
    setEmailError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: email.trim().toLowerCase(),
          password,
          category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data.error ?? "Registration failed.";
        if (data.code === "EMAIL_ALREADY_REGISTERED" || response.status === 409) {
          setEmailError(errorMessage);
        }
        setError(errorMessage);
        return;
      }

      setMessage("Registration successful! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100dvh-65px)] bg-[#FAF8F4] py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-12 border border-[#E4DDD1]">
        {/* Left Column: Craft Photographic Panel */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-end bg-[#0E1A2B] text-white overflow-hidden">
          <Image
            src="/images/editorial/lapidary-wheel-srilanka.jpg"
            alt="Sri Lankan gemstone faceting on a lap wheel in Gintota"
            fill
            sizes="460px"
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2B] via-[#0E1A2B]/45 to-transparent" />

          <div className="relative z-10 p-9 space-y-3">
            <span className="inline-block border-l-2 border-[#E5C271] pl-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C271]">
              Ceylon Gem Craft &amp; Analysis
            </span>
            <h2 className="font-display text-2xl font-bold text-white leading-snug">
              Record structured 4Cs observations and inspect real market benchmarks.
            </h2>
            <p className="text-xs text-[#C5CEDB] leading-relaxed">
              Save drafts, compare multiple stones side-by-side, and export multi-page QR-verified PDF reports.
            </p>
          </div>
        </div>

        {/* Right Column: Registration Form */}
        <div className="lg:col-span-7 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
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
                Evaluator Registration
              </span>
            </div>
          </div>

          <div className="mb-4">
            <h1 className="font-display text-3xl font-bold text-[#0E1A2B] tracking-tight">
              Create your account
            </h1>
            <p className="text-xs sm:text-sm text-[#5B6474] mt-1">
              Sign up to evaluate gemstones using calibrated gemmological standards.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-[#8B1D3B]/30 bg-[#FBECEF] p-3 text-xs text-[#8B1D3B]">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-4 rounded-xl border border-[#16654B]/30 bg-[#EBF6F1] p-3 text-xs text-[#16654B] font-medium">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Amaya Fernando"
                required
                className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC]"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                  setError("");
                }}
                placeholder="amaya@uni.lk"
                required
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "email-error" : undefined}
                className={`w-full rounded-xl border bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC] ${
                  emailError ? "border-[#8B1D3B]" : "border-[#D6CEC0]"
                }`}
              />
              {emailError && (
                <p id="email-error" className="mt-1.5 text-xs text-[#8B1D3B]" role="alert">
                  {emailError} <Link href="/login" className="font-semibold underline">Log in</Link>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                I am registering as
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15"
              >
                <option value="" disabled>Select your role</option>
                <option value="Student">Student</option>
                <option value="Trader">Trader</option>
                <option value="Gemologist">Gemologist</option>
                <option value="Professional">Professional</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="password" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  required
                  minLength={8}
                  className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC]"
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-xs font-semibold text-[#3B4252] mb-1.5">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  required
                  minLength={8}
                  className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF8F4]/50 px-4 py-2.5 text-sm text-[#121824] outline-none transition focus:border-[#183B74] focus:bg-white focus:ring-2 focus:ring-[#183B74]/15 placeholder:text-[#8D99AC]"
                />
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#3B4252]">Password strength</span>
                <span className={strength.color}>{strength.label}</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((seg) => (
                  <div
                    key={seg}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      seg <= strength.score ? "bg-[#16654B]" : "bg-[#E4DDD1]"
                    }`}
                  />
                ))}
              </div>

              <p className="text-[11px] text-[#16654B] font-medium flex items-center gap-1 pt-0.5">
                <span>✓</span>
                <span>12+ characters with a number and symbol recommended</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0E1A2B] hover:bg-[#183B74] text-white font-semibold py-3 rounded-xl shadow-sm text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-4 cursor-pointer"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="text-center text-xs sm:text-sm text-[#5B6474] mt-6">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#183B74] hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
