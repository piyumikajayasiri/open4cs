export type CurrencyPair = "USD/LKR" | "INR/LKR" | "INR/USD";

export type ExchangeRateRecord = {
  currencyPair: CurrencyPair;
  rate: number;
  source: string;
  sourceUrl?: string;
  sourceEvidence?: string;
  asOfDate: string;
  isOfficial: boolean;
  isAvailable: boolean;
  direction?: string;
  calculationTimestamp?: string;
};

export const CBSL_INR_LKR_BENCHMARK: ExchangeRateRecord = {
  currencyPair: "INR/LKR",
  rate: 3.585,
  source: "Central Bank of Sri Lanka (CBSL) Daily Indicative Exchange Rates",
  sourceUrl: "https://www.cbsl.gov.lk/en/rates-and-indicators/exchange-rates",
  sourceEvidence: "CBSL Official Financial Market Indicative Exchange Rate Benchmark",
  asOfDate: "2026-11-27",
  isOfficial: true,
  isAvailable: true,
  direction: "INR to LKR",
  calculationTimestamp: new Date().toISOString(),
};

/**
 * Validates and retrieves the active verified exchange rate for currency conversions.
 */
export function getActiveExchangeRate(
  customRate?: Partial<ExchangeRateRecord> | null,
  targetPair: CurrencyPair = "USD/LKR"
): ExchangeRateRecord | null {
  if (customRate === null) {
    return null;
  }

  // 1. Check custom rate if explicitly supplied
  if (customRate && customRate.isAvailable !== false) {
    if (
      typeof customRate.rate === "number" &&
      customRate.rate > 0 &&
      customRate.source &&
      customRate.source.trim().length > 0 &&
      customRate.asOfDate &&
      /^\d{4}-\d{2}-\d{2}$/.test(customRate.asOfDate.trim())
    ) {
      return {
        currencyPair: (customRate.currencyPair || targetPair) as CurrencyPair,
        rate: customRate.rate,
        source: customRate.source.trim(),
        sourceUrl: customRate.sourceUrl?.trim(),
        sourceEvidence: customRate.sourceEvidence?.trim(),
        asOfDate: customRate.asOfDate.trim(),
        isOfficial: Boolean(customRate.isOfficial),
        isAvailable: true,
        direction: customRate.direction || (targetPair === "INR/LKR" ? "INR to LKR" : "USD to LKR"),
        calculationTimestamp: customRate.calculationTimestamp || new Date().toISOString(),
      };
    }
    return null;
  }

  // 2. Pair-specific resolution
  if (targetPair === "INR/LKR") {
    const envInrRate = process.env.EXCHANGE_RATE_INR_LKR;
    const envInrSource = process.env.EXCHANGE_RATE_INR_SOURCE;
    const envInrDate = process.env.EXCHANGE_RATE_INR_DATE;

    if (envInrRate && envInrSource && envInrDate && /^\d{4}-\d{2}-\d{2}$/.test(envInrDate.trim())) {
      const parsedRate = Number(envInrRate);
      if (!Number.isNaN(parsedRate) && parsedRate > 0) {
        return {
          currencyPair: "INR/LKR",
          rate: parsedRate,
          source: envInrSource.trim(),
          sourceUrl: process.env.EXCHANGE_RATE_INR_URL?.trim() || CBSL_INR_LKR_BENCHMARK.sourceUrl,
          sourceEvidence: process.env.EXCHANGE_RATE_INR_EVIDENCE?.trim() || CBSL_INR_LKR_BENCHMARK.sourceEvidence,
          asOfDate: envInrDate.trim(),
          isOfficial: process.env.EXCHANGE_RATE_OFFICIAL === "true",
          isAvailable: true,
          direction: "INR to LKR",
          calculationTimestamp: new Date().toISOString(),
        };
      }
    }
    // Return CBSL benchmark
    return {
      ...CBSL_INR_LKR_BENCHMARK,
      calculationTimestamp: new Date().toISOString(),
    };
  }

  // 3. Check USD/LKR environment configuration
  const envRateStr = process.env.EXCHANGE_RATE_USD_LKR;
  const envSource = process.env.EXCHANGE_RATE_SOURCE;
  const envDate = process.env.EXCHANGE_RATE_DATE;

  if (envRateStr && envSource && envDate && /^\d{4}-\d{2}-\d{2}$/.test(envDate.trim())) {
    const parsedRate = Number(envRateStr);
    if (!Number.isNaN(parsedRate) && parsedRate > 0) {
      return {
        currencyPair: "USD/LKR",
        rate: parsedRate,
        source: envSource.trim(),
        sourceUrl: process.env.EXCHANGE_RATE_URL?.trim(),
        sourceEvidence: process.env.EXCHANGE_RATE_EVIDENCE?.trim(),
        asOfDate: envDate.trim(),
        isOfficial: process.env.EXCHANGE_RATE_OFFICIAL === "true",
        isAvailable: true,
        direction: "USD to LKR",
        calculationTimestamp: new Date().toISOString(),
      };
    }
  }

  // No verified exchange rate is actively configured -> default to null (LKR-only mode)
  return null;
}

/**
 * Converts INR amounts to LKR using verified CBSL dated conversion rates.
 */
export function convertInrToLkr(
  amountInr: number,
  customRate?: Partial<ExchangeRateRecord> | null
): {
  convertedAmountLkr: number;
  rate: number;
  source: string;
  asOfDate: string;
  direction: string;
  calculationTimestamp: string;
} | null {
  if (typeof amountInr !== "number" || isNaN(amountInr) || amountInr <= 0) {
    return null;
  }

  const rateRecord = getActiveExchangeRate(customRate, "INR/LKR");
  if (!rateRecord || !rateRecord.isAvailable || rateRecord.rate <= 0) {
    return null;
  }

  const convertedAmountLkr = Math.round(amountInr * rateRecord.rate);

  return {
    convertedAmountLkr,
    rate: rateRecord.rate,
    source: rateRecord.source,
    asOfDate: rateRecord.asOfDate,
    direction: rateRecord.direction || "INR to LKR",
    calculationTimestamp: rateRecord.calculationTimestamp || new Date().toISOString(),
  };
}
