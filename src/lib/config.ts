/**
 * Centralized Application URL and Environment Configuration.
 * Derives the canonical base URL from environment variables, falling back to window.location in browser.
 */
export function getAppBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXTAUTH_URL ||
    process.env.APP_URL ||
    (typeof window !== "undefined" ? window.location.origin : "");
  return raw.trim().replace(/\/$/, "");
}

export const APP_CONFIG = {
  appName: "Open 4Cs",
  appDescription: "Structured 4Cs Gemstone Evaluation & Pricing System",
  currency: "LKR",
  defaultMarketContext: "Wholesale",
  productionRuleVersion: "Rule v4.2 Deterministic",
  reportRendererVersion: "report-layout-v1",
} as const;
