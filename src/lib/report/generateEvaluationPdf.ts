import { PDFDocument, PDFPage, PDFFont, RGB, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import fs from "fs";
import path from "path";

export type ComparableItem = {
  referenceId?: string;
  variety?: string;
  caratWeight?: number;
  referencePrice?: number;
  currency?: string;
  pricePerCaratLkr?: number;
  similarity?: number;
  sourceSeller?: string;
  marketContext?: string;
  transactionContext?: string;
  sourceUrl?: string;
  [key: string]: unknown;
};

export type ReportData = {
  reportTitle: string;
  evaluationId: string;
  generatedAt: string;
  evaluationDate: string | Date;

  user: {
    name: string;
    category: string;
  };

  gemstone: {
    variety: string;
    caratWeight: number;
    color: Record<string, unknown>;
    clarity: Record<string, unknown>;
    cut: Record<string, unknown>;
    treatment: unknown;
    origin: unknown;
    informationReliability: Record<string, unknown>;
    photoUrl?: string;
  };

  scores: {
    overall: number;
    color: number;
    clarity: number;
    cut: number;
    carat: number;
  };

  priceSuggestion: {
    available: boolean;
    suggestedPrice: number | null;
    minimumPrice: number | null;
    maximumPrice: number | null;
    currency: string | null;
    priceLkr?: number | null;
    priceUsd?: number | null;
    pricePerCaratLkr?: number | null;
    pricePerCaratUsd?: number | null;
    priceRangeLkr?: { minimum: number; maximum: number } | null;
    priceRangeUsd?: { minimum: number; maximum: number } | null;
    priceRangePerCaratLkr?: { minimum: number; maximum: number } | null;
    evidenceBasis?: string;
    sourceMarket?: string;
    marketBasis?: string;
    activeEstimateState?: string;
    basisExplanation?: string;
    evidenceGapMessage?: string;
    comparablesCount?: number;
    contributingComparables?: ComparableItem[];
    pricingSnapshot?: Record<string, unknown> | null;
    exchangeRate?: {
      rate: number;
      source: string;
      asOfDate: string;
      isAvailable: boolean;
    } | null;
    marketLevel?: string;
    isRealMarketData?: boolean;
    reason?: string;
  };

  referenceComparison: {
    available: boolean;
    referenceName: string | null;
    similarity: number | null;
  };

  recommendations: string[];
  ruleVersion: string;
  userStatement: string;
  disclaimer: string;
};

export function isSafeExternalImageUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    const hostname = parsed.hostname.toLowerCase();

    // Disallow private/internal loopback addresses and cloud metadata endpoints to prevent SSRF
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "::1" ||
      hostname === "0.0.0.0" ||
      hostname === "169.254.169.254" ||
      hostname.startsWith("10.") ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("172.16.") ||
      hostname.startsWith("172.17.") ||
      hostname.startsWith("172.18.") ||
      hostname.startsWith("172.19.") ||
      hostname.startsWith("172.2") ||
      hostname.startsWith("172.30.") ||
      hostname.startsWith("172.31.") ||
      hostname.endsWith(".internal") ||
      hostname.endsWith(".local")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function generateEvaluationPdf(report: ReportData): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();

  // Determine page count: 2 pages by default; add Page 3 only if there are multiple contributing comparables (>=2)
  const rawComparables =
    report.priceSuggestion.contributingComparables ||
    (report.priceSuggestion.pricingSnapshot as { contributingComparables?: ComparableItem[] } | undefined)?.contributingComparables ||
    [];
  const hasMultipleComparables = Array.isArray(rawComparables) && rawComparables.length >= 2;
  const totalPages = hasMultipleComparables ? 3 : 2;

  const page1 = pdf.addPage([595.28, 841.89]);
  const page2 = pdf.addPage([595.28, 841.89]);
  const page3 = hasMultipleComparables ? pdf.addPage([595.28, 841.89]) : null;

  const regularFont = await pdf.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold);
  const italicFont = await pdf.embedFont(StandardFonts.HelveticaOblique);

  // Palette Colors
  const darkNavy = rgb(0.04, 0.08, 0.16); // #0B1528
  const primaryBlue = rgb(0.14, 0.38, 0.92); // #2563EB
  const textDark = rgb(0.09, 0.12, 0.18); // #0F172A
  const textMuted = rgb(0.40, 0.45, 0.53); // #64748B
  const textSubtle = rgb(0.58, 0.64, 0.72); // #94A3B8
  const borderLight = rgb(0.89, 0.92, 0.95); // #E2E8F0
  const bgLight = rgb(0.97, 0.98, 0.99); // #F8FAFC
  const amberBg = rgb(0.99, 0.98, 0.94); // #FEFCE8
  const amberBorder = rgb(0.98, 0.88, 0.60); // #FDE047
  const amberText = rgb(0.53, 0.33, 0.04); // #854D0E
  const emeraldDark = rgb(0.02, 0.47, 0.34); // #047857

  const margin = 42;
  const contentWidth = 595.28 - margin * 2; // 511.28 pt

  // =========================================================================
  // PAGE 1: GEMSTONE IDENTIFICATION & REPORTED PHYSICAL CHARACTERISTICS
  // =========================================================================
  {
    let y = 841.89 - margin;

    // Header Top Bar
    page1.drawRectangle({
      x: margin,
      y: y - 56,
      width: contentWidth,
      height: 56,
      color: darkNavy,
    });

    // Brand Label
    page1.drawText("OPEN 4Cs · GEMSTONE ASSESSMENT", {
      x: margin + 18,
      y: y - 20,
      size: 8,
      font: boldFont,
      color: rgb(0.55, 0.75, 1.0),
    });

    page1.drawText("Gemstone Assessment Report", {
      x: margin + 18,
      y: y - 42,
      size: 15,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    // Report Number & Date (Cleanly positioned on right with strict max width)
    const reportNumStr = `Report #: ${fitText(report.evaluationId || "CEY-2026-VAL", 145, 8, boldFont)}`;
    const dateStr = `Date: ${formatDateShort(report.evaluationDate || report.generatedAt)}`;

    page1.drawText(reportNumStr, {
      x: margin + contentWidth - boldFont.widthOfTextAtSize(reportNumStr, 8) - 18,
      y: y - 20,
      size: 8,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    page1.drawText(dateStr, {
      x: margin + contentWidth - regularFont.widthOfTextAtSize(dateStr, 8) - 18,
      y: y - 38,
      size: 8,
      font: regularFont,
      color: rgb(0.8, 0.85, 0.9),
    });

    y -= 68;

    // Mandatory Legal Notice Banner with dynamic height calculation
    const mandatoryStatement =
      "This report provides a rule-based assessment and price suggestion derived from submitted gemstone characteristics and verified market reference data. It does not constitute a gemological laboratory identification certificate, an appraisal, or a guarantee of value.";
    const bannerLines = wrapTextLines(mandatoryStatement, contentWidth - 24, 7.5, regularFont);
    const bannerHeight = 18 + bannerLines.length * 10;

    page1.drawRectangle({
      x: margin,
      y: y - bannerHeight,
      width: contentWidth,
      height: bannerHeight,
      color: amberBg,
      borderColor: amberBorder,
      borderWidth: 1,
    });

    page1.drawText("MANDATORY GEMMOLOGICAL DISCLAIMER", {
      x: margin + 12,
      y: y - 14,
      size: 7.5,
      font: boldFont,
      color: amberText,
    });

    let bannerTextY = y - 25;
    for (const bLine of bannerLines) {
      page1.drawText(bLine, {
        x: margin + 12,
        y: bannerTextY,
        size: 7.5,
        font: regularFont,
        color: amberText,
      });
      bannerTextY -= 10;
    }

    y -= bannerHeight + 12;

    // Two-Column Section
    const colGap = 16;
    const colWidth = (contentWidth - colGap) / 2; // ~247.6 pt

    // Left Column: Gemstone Overview & Dimensions
    const leftX = margin;
    let leftY = y;

    // Specimen Photo Box
    const photoBoxHeight = 135;
    page1.drawRectangle({
      x: leftX,
      y: leftY - photoBoxHeight,
      width: colWidth,
      height: photoBoxHeight,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });

    page1.drawText("GEMSTONE PHOTOGRAPHIC REFERENCE", {
      x: leftX + 12,
      y: leftY - 18,
      size: 7.5,
      font: boldFont,
      color: textSubtle,
    });

    let imageEmbedded = false;
    if (report.gemstone.photoUrl && typeof report.gemstone.photoUrl === "string") {
      try {
        const rawPhoto = report.gemstone.photoUrl.trim();
        let imageBytes: Uint8Array | null = null;
        let isPng = false;

        if (rawPhoto.startsWith("data:image/png;base64,")) {
          imageBytes = Buffer.from(rawPhoto.replace(/^data:image\/png;base64,/, ""), "base64");
          isPng = true;
        } else if (rawPhoto.startsWith("data:image/jpeg;base64,") || rawPhoto.startsWith("data:image/jpg;base64,")) {
          imageBytes = Buffer.from(rawPhoto.replace(/^data:image\/(jpeg|jpg);base64,/, ""), "base64");
          isPng = false;
        } else if (rawPhoto.startsWith("http://") || rawPhoto.startsWith("https://")) {
          if (isSafeExternalImageUrl(rawPhoto)) {
            try {
              const controller = new AbortController();
              const timeoutId = setTimeout(() => controller.abort(), 3000);
              const imgRes = await fetch(rawPhoto, { signal: controller.signal });
              clearTimeout(timeoutId);

              if (imgRes.ok) {
                const contentLength = Number(imgRes.headers.get("content-length") || 0);
                if (contentLength <= 5 * 1024 * 1024) {
                  const arrayBuf = await imgRes.arrayBuffer();
                  if (arrayBuf.byteLength <= 5 * 1024 * 1024) {
                    imageBytes = Buffer.from(arrayBuf);
                    isPng =
                      rawPhoto.toLowerCase().includes(".png") ||
                      (imgRes.headers.get("content-type")?.includes("png") ?? false);
                  }
                }
              }
            } catch {
              // Ignore network fetch error; fallback to placeholder
            }
          }
        } else if (rawPhoto.startsWith("/") || !rawPhoto.includes("://")) {
          try {
            const localPath = path.join(process.cwd(), "public", rawPhoto.replace(/^\//, ""));
            if (fs.existsSync(localPath)) {
              imageBytes = fs.readFileSync(localPath);
              isPng = localPath.toLowerCase().endsWith(".png");
            }
          } catch {
            // Ignore filesystem error; fallback to placeholder
          }
        }

        if (imageBytes && imageBytes.length > 0) {
          const embeddedImage = isPng
            ? await pdf.embedPng(imageBytes)
            : await pdf.embedJpg(imageBytes);

          const maxImgW = colWidth - 24;
          const maxImgH = 80;
          const imgDims = embeddedImage.scaleToFit(maxImgW, maxImgH);

          page1.drawImage(embeddedImage, {
            x: leftX + (colWidth - imgDims.width) / 2,
            y: leftY - 26 - imgDims.height,
            width: imgDims.width,
            height: imgDims.height,
          });
          imageEmbedded = true;
        }
      } catch {
        // Fallback to vector icon if base64 decoding fails
      }
    }

    if (!imageEmbedded) {
      // Stylized jewel icon placeholder
      page1.drawRectangle({
        x: leftX + colWidth / 2 - 30,
        y: leftY - 90,
        width: 60,
        height: 48,
        color: rgb(0.92, 0.95, 0.99),
        borderColor: primaryBlue,
        borderWidth: 1,
      });
      page1.drawText("FACETED", {
        x: leftX + colWidth / 2 - 18,
        y: leftY - 65,
        size: 7,
        font: boldFont,
        color: primaryBlue,
      });
      page1.drawText("CORUNDUM", {
        x: leftX + colWidth / 2 - 24,
        y: leftY - 76,
        size: 7,
        font: boldFont,
        color: primaryBlue,
      });
    }

    page1.drawText("Visual reference only. Not an optical spectroscopy scan.", {
      x: leftX + 16,
      y: leftY - 124,
      size: 6.8,
      font: italicFont,
      color: textMuted,
    });

    leftY -= photoBoxHeight + 12;

    // Left Column: Physical Measurements Table
    const physicalTableHeight = 175;
    page1.drawRectangle({
      x: leftX,
      y: leftY - physicalTableHeight,
      width: colWidth,
      height: physicalTableHeight,
      color: rgb(1, 1, 1),
      borderColor: borderLight,
      borderWidth: 1,
    });

    page1.drawText("PHYSICAL MEASUREMENTS", {
      x: leftX + 12,
      y: leftY - 18,
      size: 8.5,
      font: boldFont,
      color: darkNavy,
    });

    const cutObj = (report.gemstone.cut || {}) as Record<string, unknown>;
    const lenVal = formatNum(cutObj.length);
    const widVal = formatNum(cutObj.width);
    const depVal = formatNum(cutObj.depth);

    const shapeVal = String(
      (report.gemstone as Record<string, unknown>).shape ||
        cutObj.shape ||
        "Oval"
    );
    const cutStyleVal = String(cutObj.cutStyle || "Mixed Cut");
    const shapeAndCut = `${shapeVal} · ${cutStyleVal}`;

    const physicalSpecs = [
      ["Carat Weight", `${formatNum(report.gemstone.caratWeight)} ct`, "[Measured]"],
      ["Shape & Cut", shapeAndCut, "[User Declared]"],
      ["Length", `${lenVal} mm`, "[Measured]"],
      ["Width", `${widVal} mm`, "[Measured]"],
      ["Depth", `${depVal} mm`, "[Measured]"],
      ["Symmetry", formatVal(cutObj.symmetry), "[Observed]"],
      ["Polish", formatVal(cutObj.polish), "[Observed]"],
    ];

    let rowY = leftY - 36;
    for (const [k, v, tag] of physicalSpecs) {
      page1.drawText(k, { x: leftX + 12, y: rowY, size: 7.8, font: regularFont, color: textMuted });
      // Fit value into available space (~95pt) so it strictly never overlaps tag
      const fittedV = fitText(v, 94, 7.8, boldFont);
      page1.drawText(fittedV, { x: leftX + 88, y: rowY, size: 7.8, font: boldFont, color: textDark });
      page1.drawText(tag, { x: leftX + colWidth - 62, y: rowY, size: 6.5, font: boldFont, color: primaryBlue });
      rowY -= 19;
    }

    // Right Column: Reported Characteristics Table
    const rightX = margin + colWidth + colGap;
    const rightY = y;
    const rightTableHeight = photoBoxHeight + 12 + physicalTableHeight; // exactly 322 pt

    page1.drawRectangle({
      x: rightX,
      y: rightY - rightTableHeight,
      width: colWidth,
      height: rightTableHeight,
      color: rgb(1, 1, 1),
      borderColor: borderLight,
      borderWidth: 1,
    });

    page1.drawText("REPORTED PHYSICAL CHARACTERISTICS", {
      x: rightX + 12,
      y: rightY - 18,
      size: 8.5,
      font: boldFont,
      color: darkNavy,
    });

    const colorObj = (report.gemstone.color || {}) as Record<string, unknown>;
    const clarityObj = (report.gemstone.clarity || {}) as Record<string, unknown>;
    const relObj = (report.gemstone.informationReliability || {}) as Record<string, unknown>;

    const declaredSpecies = String(
      (report.gemstone as Record<string, unknown>).species ||
        ((report.gemstone as Record<string, unknown>).naturalStatus
          ? `${(report.gemstone as Record<string, unknown>).naturalStatus} Corundum`
          : "Corundum (User Declared)")
    );

    const charSpecs = [
      ["Mineral Species", declaredSpecies, "[User Declared]"],
      ["Gemstone Variety", report.gemstone.variety || "Blue Sapphire", "[User Declared]"],
      ["Primary Hue", formatVal(colorObj.hue), "[User Graded]"],
      ["Tone (1–9 Scale)", formatVal(colorObj.tone), "[User Graded]"],
      ["Saturation (1–6)", formatVal(colorObj.saturation), "[User Graded]"],
      ["Color Distribution", formatVal(colorObj.distribution), "[User Graded]"],
      ["Color Zoning", formatVal(colorObj.zoning), "[Observed]"],
      ["Naked-Eye Clarity", formatVal(clarityObj.nakedEye), "[Observed]"],
      ["10× Loupe Magnif.", formatVal(clarityObj.loupe10x), "[Observed]"],
      ["Inclusion Relief", formatVal(clarityObj.severity), "[Observed]"],
      ["Thermal Treatment", formatVal(getDisplayVal(report.gemstone.treatment)), `[${formatVal(relObj.treatment)}]`],
      ["Declared Origin", formatVal(getDisplayVal(report.gemstone.origin)), `[${formatVal(relObj.origin)}]`],
    ];

    let rRowY = rightY - 36;
    for (const [k, v, tag] of charSpecs) {
      page1.drawText(k, { x: rightX + 12, y: rRowY, size: 7.8, font: regularFont, color: textMuted });
      // Fit value cleanly into available width (~82pt) so it strictly never overlaps tag
      const fittedV = fitText(v, 82, 7.8, boldFont);
      page1.drawText(fittedV, { x: rightX + 102, y: rRowY, size: 7.8, font: boldFont, color: textDark });
      page1.drawText(tag, { x: rightX + colWidth - 62, y: rRowY, size: 6.5, font: boldFont, color: primaryBlue });
      rRowY -= 22;
    }

    y -= rightTableHeight + 14;

    // Evaluator & Client Box
    page1.drawRectangle({
      x: margin,
      y: y - 56,
      width: contentWidth,
      height: 56,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });

    page1.drawText("SUBMITTED CLIENT & EVALUATION METADATA", {
      x: margin + 12,
      y: y - 16,
      size: 7.5,
      font: boldFont,
      color: textSubtle,
    });

    page1.drawText(`Client Name: ${fitText(report.user.name || "Portal User", 210, 8, boldFont)}`, {
      x: margin + 12,
      y: y - 32,
      size: 8,
      font: boldFont,
      color: textDark,
    });

    page1.drawText(`Category: ${fitText(report.user.category || "Professional Member", 210, 8, regularFont)}`, {
      x: margin + 12,
      y: y - 46,
      size: 8,
      font: regularFont,
      color: textMuted,
    });

    page1.drawText(`Rule Snapshot: ${fitText(report.ruleVersion || "Open 4Cs v4.2 Deterministic", 220, 8, boldFont)}`, {
      x: margin + 260,
      y: y - 32,
      size: 8,
      font: boldFont,
      color: textDark,
    });

    page1.drawText(`Evaluation Protocol: Open 4Cs Provisional Modelling Framework`, {
      x: margin + 260,
      y: y - 46,
      size: 8,
      font: regularFont,
      color: textMuted,
    });

    // Page 1 Footer
    page1.drawLine({
      start: { x: margin, y: 40 },
      end: { x: margin + contentWidth, y: 40 },
      thickness: 0.5,
      color: borderLight,
    });

    page1.drawText(`Open 4Cs Gemstone Assessment Report · Page 1 of ${totalPages}`, {
      x: margin,
      y: 28,
      size: 7.5,
      font: regularFont,
      color: textMuted,
    });

    page1.drawText("Verified Deterministic Engine · Not a Laboratory Certificate", {
      x: margin + contentWidth - 220,
      y: 28,
      size: 7.5,
      font: italicFont,
      color: textMuted,
    });
  }

  // =========================================================================
  // PAGE 2: 4C ASSESSMENT SCORES, PRICE SUGGESTION & MARKET EVIDENCE
  // =========================================================================
  {
    let y = 841.89 - margin;

    // Header Top Bar
    page2.drawRectangle({
      x: margin,
      y: y - 44,
      width: contentWidth,
      height: 44,
      color: darkNavy,
    });

    page2.drawText("Open 4Cs Assessment Report · Algorithmic Scores & Market Evidence", {
      x: margin + 16,
      y: y - 26,
      size: 11,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    const page2Label = `Page 2 of ${totalPages}`;
    page2.drawText(page2Label, {
      x: margin + contentWidth - boldFont.widthOfTextAtSize(page2Label, 8.5) - 16,
      y: y - 26,
      size: 8.5,
      font: boldFont,
      color: rgb(0.8, 0.85, 0.9),
    });

    y -= 56;

    // Component Scores Matrix (4 Columns)
    const factorBoxWidth = (contentWidth - 30) / 4; // ~120 pt
    const factorScores = [
      { name: "Color", weight: "35% Weight", score: report.scores.color, color: primaryBlue },
      { name: "Clarity", weight: "25% Weight", score: report.scores.clarity, color: rgb(0.06, 0.65, 0.74) },
      { name: "Cut", weight: "20% Weight", score: report.scores.cut, color: rgb(0.1, 0.68, 0.45) },
      { name: "Carat", weight: "20% Weight", score: report.scores.carat, color: rgb(0.45, 0.25, 0.75) },
    ];

    let factorX = margin;
    for (const factor of factorScores) {
      page2.drawRectangle({
        x: factorX,
        y: y - 72,
        width: factorBoxWidth,
        height: 72,
        color: bgLight,
        borderColor: borderLight,
        borderWidth: 1,
      });

      page2.drawText(factor.name.toUpperCase(), {
        x: factorX + 12,
        y: y - 18,
        size: 8,
        font: boldFont,
        color: textDark,
      });

      page2.drawText(factor.weight, {
        x: factorX + 12,
        y: y - 28,
        size: 7,
        font: regularFont,
        color: textMuted,
      });

      const scoreNum = typeof factor.score === "number" ? factor.score.toFixed(1) : "—";
      page2.drawText(scoreNum, {
        x: factorX + 12,
        y: y - 56,
        size: 20,
        font: boldFont,
        color: factor.color,
      });

      page2.drawText("/ 100", {
        x: factorX + 64,
        y: y - 56,
        size: 8,
        font: regularFont,
        color: textSubtle,
      });

      factorX += factorBoxWidth + 10;
    }

    y -= 84;

    // Overall Composite Score & Quality Band Card
    page2.drawRectangle({
      x: margin,
      y: y - 62,
      width: contentWidth,
      height: 62,
      color: rgb(1, 1, 1),
      borderColor: primaryBlue,
      borderWidth: 1.5,
    });

    page2.drawText("COMPOSITE 4C PROVISIONAL SCORE", {
      x: margin + 16,
      y: y - 18,
      size: 7.5,
      font: boldFont,
      color: textMuted,
    });

    const overallNum = typeof report.scores.overall === "number" ? report.scores.overall.toFixed(1) : "—";
    page2.drawText(overallNum, {
      x: margin + 16,
      y: y - 48,
      size: 22,
      font: boldFont,
      color: darkNavy,
    });

    page2.drawText("OUT OF 100", {
      x: margin + 74,
      y: y - 46,
      size: 8.5,
      font: boldFont,
      color: textSubtle,
    });

    // Rating Band badge
    let gradeBand = "Commercial Quality";
    if (report.scores.overall >= 90) gradeBand = "Exceptional / Gem Quality";
    else if (report.scores.overall >= 80) gradeBand = "Fine Quality";
    else if (report.scores.overall < 65) gradeBand = "Promotional Quality";

    page2.drawRectangle({
      x: margin + contentWidth - 170,
      y: y - 48,
      width: 154,
      height: 32,
      color: rgb(0.93, 0.96, 1.0),
      borderColor: primaryBlue,
      borderWidth: 1,
    });

    page2.drawText("QUALITY CLASSIFICATION", {
      x: margin + contentWidth - 162,
      y: y - 26,
      size: 6.5,
      font: boldFont,
      color: primaryBlue,
    });

    page2.drawText(gradeBand, {
      x: margin + contentWidth - 162,
      y: y - 42,
      size: 8.5,
      font: boldFont,
      color: darkNavy,
    });

    y -= 74;

    // Indicative Market / Valuation Box (Cleanly Divided & Free of Overlaps)
    const valBoxHeight = 98;
    page2.drawRectangle({
      x: margin,
      y: y - valBoxHeight,
      width: contentWidth,
      height: valBoxHeight,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });

    const snapshot = report.priceSuggestion.pricingSnapshot as Record<string, unknown> | undefined;
    const isRetailAsking =
      report.priceSuggestion.evidenceBasis?.toLowerCase().includes("retail") ||
      report.priceSuggestion.marketBasis?.toLowerCase().includes("retail") ||
      snapshot?.activeEstimateState === "INDICATIVE_RETAIL_ASKING";

    const isRealMarket = report.priceSuggestion.isRealMarketData === true || isRetailAsking;
    const marketHeaderBase = isRetailAsking
      ? "INDICATIVE RETAIL ASKING PRICE (INDIAN RETAIL MARKET, CONVERTED TO LKR)"
      : isRealMarket
      ? "INDICATIVE WHOLESALE MARKET RANGE (VERIFIED COMPLETED SALES)"
      : "ILLUSTRATIVE PRICE RANGE (DEMONSTRATION / ACADEMIC DATA)";
    const suggestionYear = String(report.evaluationDate || report.generatedAt).match(/\b\d{4}\b/)?.[0] || "year unavailable";
    const marketHeader = fitText(`${marketHeaderBase} · PRICE SUGGESTED IN ${suggestionYear}`, contentWidth - 32, 7.8, boldFont);

    page2.drawText(marketHeader, {
      x: margin + 16,
      y: y - 16,
      size: 7.8,
      font: boldFont,
      color: darkNavy,
    });

    if (
      report.priceSuggestion.available &&
      report.priceSuggestion.suggestedPrice != null &&
      report.priceSuggestion.currency
    ) {
      // 2-Column Structured Layout within Valuation Box
      const leftColW = 285;
      const rightColX = margin + 295;
      const rightColW = contentWidth - 295 - 16; // ~200 pt

      // Vertical subtle divider line
      page2.drawLine({
        start: { x: margin + 288, y: y - 24 },
        end: { x: margin + 288, y: y - valBoxHeight + 8 },
        thickness: 0.5,
        color: borderLight,
      });

      const lkrPrice = report.priceSuggestion.priceLkr ?? report.priceSuggestion.suggestedPrice;
      const usdPrice = report.priceSuggestion.priceUsd;
      const minLkr = report.priceSuggestion.priceRangeLkr?.minimum ?? report.priceSuggestion.minimumPrice ?? lkrPrice * 0.9;
      const maxLkr = report.priceSuggestion.priceRangeLkr?.maximum ?? report.priceSuggestion.maximumPrice ?? lkrPrice * 1.1;
      const minUsd = report.priceSuggestion.priceRangeUsd?.minimum;
      const maxUsd = report.priceSuggestion.priceRangeUsd?.maximum;
      const fx = report.priceSuggestion.exchangeRate;

      const pricePerCaratLkr =
        report.priceSuggestion.pricePerCaratLkr ||
        (report.gemstone.caratWeight > 0 ? Math.round(lkrPrice / report.gemstone.caratWeight) : null);

      // Line 1: Main LKR Benchmark Headline
      const lkrHeadline = `LKR ${formatMoneyNum(lkrPrice)}`;
      page2.drawText(lkrHeadline, {
        x: margin + 16,
        y: y - 38,
        size: 13,
        font: boldFont,
        color: emeraldDark,
      });

      // Sub-line: USD & Per-Carat Rate
      const subRateParts: string[] = [];
      if (typeof usdPrice === "number" && usdPrice > 0) {
        subRateParts.push(`~ $${formatMoneyNum(usdPrice)} USD`);
      }
      if (pricePerCaratLkr) {
        subRateParts.push(`LKR ${formatMoneyNum(pricePerCaratLkr)} / ct`);
      }
      const subRateLine = fitText(subRateParts.join(" · "), leftColW - 16, 7.8, boldFont);
      page2.drawText(subRateLine, {
        x: margin + 16,
        y: y - 52,
        size: 7.8,
        font: boldFont,
        color: textDark,
      });

      // Line 2: Estimated Range
      const rangeLabel = isRetailAsking
        ? "Indicative Range"
        : isRealMarket
        ? "Estimated Range"
        : "Illustrative range";
      let rangeText = `${rangeLabel}: LKR ${formatMoneyNum(minLkr)} – ${formatMoneyNum(maxLkr)}`;
      if (typeof minUsd === "number" && typeof maxUsd === "number") {
        rangeText += ` (~ $${formatMoneyNum(minUsd)} – $${formatMoneyNum(maxUsd)})`;
      }
      const rangeLine = fitText(rangeText, leftColW - 16, 7.2, regularFont);
      page2.drawText(rangeLine, {
        x: margin + 16,
        y: y - 66,
        size: 7.2,
        font: regularFont,
        color: textDark,
      });

      // Line 3: Basis & FX metadata (truncated/fitted safely)
      const basis = report.priceSuggestion.evidenceBasis || (isRealMarket ? "Verified Wholesale B2B Clearing Sales" : "Pedagogical Benchmark Records");
      const fxLine = isRetailAsking
        ? "Basis: Indian Retail Asking (Only Natural Gemstones) · CBSL: 1 INR = 3.585 LKR. Not wholesale."
        : fx && fx.isAvailable && fx.rate > 0
        ? `Basis: ${basis} · Dated CBSL FX: 1 USD = ${fx.rate} LKR (${fx.asOfDate})`
        : `Basis: ${basis} · Regional LKR Benchmark Trading Currency`;
      const fittedFx = fitText(fxLine, leftColW - 16, 6.5, regularFont);
      page2.drawText(fittedFx, {
        x: margin + 16,
        y: y - 82,
        size: 6.5,
        font: regularFont,
        color: textMuted,
      });

      // RIGHT COLUMN: Benchmark source, similarity match & active count
      const sourceLabel = isRetailAsking
        ? "Retail Market Source:"
        : isRealMarket
        ? "Market Benchmark Source:"
        : "Illustrative Benchmark Source:";
      page2.drawText(sourceLabel, {
        x: rightColX,
        y: y - 36,
        size: 7,
        font: regularFont,
        color: textMuted,
      });

      const compName = isRetailAsking
        ? "Only Natural Gemstones (Public Retail Catalog)"
        : report.referenceComparison.referenceName || (isRealMarket ? "Colombo B2B Dealer References" : "Demonstration Trade Parcels");
      const compLines = wrapTextLines(compName, rightColW - 8, 7.5, boldFont).slice(0, 2);
      let compLineY = y - 48;
      for (const cl of compLines) {
        page2.drawText(cl, {
          x: rightColX,
          y: compLineY,
          size: 7.5,
          font: boldFont,
          color: textDark,
        });
        compLineY -= 10;
      }

      if (report.referenceComparison.similarity) {
        page2.drawText(`Similarity Match: ${report.referenceComparison.similarity.toFixed(1)}%`, {
          x: rightColX,
          y: y - 72,
          size: 7.2,
          font: boldFont,
          color: primaryBlue,
        });
      }

      const compCount = report.priceSuggestion.comparablesCount || (hasMultipleComparables ? rawComparables.length : 0);
      if (compCount > 0) {
        page2.drawText(`Contributing Comparables: ${compCount} reviewed reference${compCount > 1 ? "s" : ""}`, {
          x: rightColX,
          y: y - 84,
          size: 6.5,
          font: regularFont,
          color: textMuted,
        });
      }
    } else {
      // Unavailable price suggestion layout
      page2.drawText("Market Price Suggestion: Unavailable — Insufficient Comparable Evidence", {
        x: margin + 16,
        y: y - 38,
        size: 9.5,
        font: boldFont,
        color: textDark,
      });

      const unavailReason =
        report.priceSuggestion.evidenceGapMessage ||
        report.priceSuggestion.reason ||
        "At least 3 verified completed-sale commercial transaction records are required. Demo and unverified records are strictly excluded from commercial valuation.";

      const reasonLines = wrapTextLines(unavailReason, contentWidth - 32, 7.5, regularFont).slice(0, 2);
      let rY = y - 52;
      for (const rl of reasonLines) {
        page2.drawText(rl, {
          x: margin + 16,
          y: rY,
          size: 7.5,
          font: regularFont,
          color: textMuted,
        });
        rY -= 11;
      }

      page2.drawText(
        "Gemstone 4C quality scores are calculated using provisional Open 4Cs modelling rules and remain available when market data is insufficient.",
        {
          x: margin + 16,
          y: y - 80,
          size: 7,
          font: italicFont,
          color: primaryBlue,
        }
      );
    }

    y -= valBoxHeight + 12;

    // Recommendations & Professional Guidance (Content-Aware Wrapped Bullets)
    const recBoxHeight = 106;
    page2.drawRectangle({
      x: margin,
      y: y - recBoxHeight,
      width: contentWidth,
      height: recBoxHeight,
      color: rgb(1, 1, 1),
      borderColor: borderLight,
      borderWidth: 1,
    });

    page2.drawText("RECOMMENDATIONS & PROFESSIONAL GUIDANCE", {
      x: margin + 16,
      y: y - 18,
      size: 8.5,
      font: boldFont,
      color: darkNavy,
    });

    const recs =
      report.recommendations.length > 0
        ? report.recommendations.slice(0, 4)
        : [
            "Request treatment assessment from a qualified gemmological laboratory.",
            "Check facet alignment and symmetry under 10× magnification to assess pavilion light return.",
            "Record calibrated dimensions on precision instruments before finalizing commercial decisions.",
          ];

    let recY = y - 34;
    for (let i = 0; i < recs.length; i++) {
      const bulletLines = wrapTextLines(recs[i], contentWidth - 44, 7.5, regularFont);
      page2.drawText("•", {
        x: margin + 16,
        y: recY,
        size: 7.5,
        font: boldFont,
        color: primaryBlue,
      });

      for (let j = 0; j < bulletLines.length; j++) {
        page2.drawText(bulletLines[j], {
          x: margin + 26,
          y: recY,
          size: 7.5,
          font: regularFont,
          color: textDark,
        });
        recY -= 11;
        if (recY < y - recBoxHeight + 12) break;
      }
      recY -= 2;
      if (recY < y - recBoxHeight + 12) break;
    }

    y -= recBoxHeight + 12;

    // Governance, QR Verification & Deterministic Sign-Off
    const qrBoxHeight = 74;
    page2.drawRectangle({
      x: margin,
      y: y - qrBoxHeight,
      width: contentWidth,
      height: qrBoxHeight,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });

    const rawBaseUrl =
      process.env.NEXTAUTH_URL ||
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.APP_URL ||
      "";
    const baseUrl = rawBaseUrl.trim().replace(/\/$/, "");
    const isUrlConfigured = baseUrl.length > 0;
    const auditRecordUrl = isUrlConfigured
      ? `${baseUrl}/verify/${report.evaluationId}`
      : null;

    if (isUrlConfigured && auditRecordUrl) {
      // Generate genuine scannable QR code encoded to the record URL
      let qrImageEmbedded = false;
      try {
        const qrPngBuffer = await QRCode.toBuffer(auditRecordUrl, {
          type: "png",
          margin: 1,
          width: 150,
          errorCorrectionLevel: "M",
        });
        const qrImage = await pdf.embedPng(qrPngBuffer);
        page2.drawImage(qrImage, {
          x: margin + 14,
          y: y - 64,
          width: 52,
          height: 52,
        });
        qrImageEmbedded = true;
      } catch (qrErr) {
        console.warn("Failed to generate QR code PNG:", qrErr);
      }

      if (!qrImageEmbedded) {
        page2.drawRectangle({
          x: margin + 14,
          y: y - 64,
          width: 52,
          height: 52,
          color: rgb(1, 1, 1),
          borderColor: darkNavy,
          borderWidth: 1,
        });
      }

      page2.drawText("DIGITAL AUDIT & RECORD VERIFICATION", {
        x: margin + 74,
        y: y - 18,
        size: 8,
        font: boldFont,
        color: darkNavy,
      });

      // Fit or wrap URL safely so it never crosses the right box border
      const fittedUrl = fitText(`Record URL: ${auditRecordUrl}`, contentWidth - 88, 7, regularFont);
      page2.drawText(fittedUrl, {
        x: margin + 74,
        y: y - 32,
        size: 7,
        font: regularFont,
        color: primaryBlue,
      });

      page2.drawText("Access to saved Open 4Cs assessment record · Not independent laboratory verification", {
        x: margin + 74,
        y: y - 46,
        size: 6.5,
        font: italicFont,
        color: textMuted,
      });

      page2.drawText(`Open 4Cs Rule Core ${report.ruleVersion || "prototype-v1"} · Immutable University Evaluation Record`, {
        x: margin + 74,
        y: y - 58,
        size: 6.5,
        font: regularFont,
        color: textDark,
      });
    } else {
      // Unconfigured Application URL: omit QR code and clearly explain record access is not configured
      page2.drawRectangle({
        x: margin + 14,
        y: y - 64,
        width: 52,
        height: 52,
        color: rgb(0.96, 0.96, 0.98),
        borderColor: borderLight,
        borderWidth: 1,
      });

      page2.drawText("NO QR", {
        x: margin + 16,
        y: y - 34,
        size: 8,
        font: boldFont,
        color: textMuted,
      });

      page2.drawText("UNCONFIGURED", {
        x: margin + 8,
        y: y - 46,
        size: 5,
        font: regularFont,
        color: textSubtle,
      });

      page2.drawText("DIGITAL AUDIT & RECORD VERIFICATION", {
        x: margin + 74,
        y: y - 18,
        size: 8,
        font: boldFont,
        color: darkNavy,
      });

      page2.drawText("Digital record verification is unavailable: Application URL is not configured.", {
        x: margin + 74,
        y: y - 32,
        size: 7,
        font: boldFont,
        color: rgb(0.75, 0.2, 0.2),
      });

      page2.drawText("Configure NEXTAUTH_URL or NEXT_PUBLIC_APP_URL to enable direct QR verification of saved records.", {
        x: margin + 74,
        y: y - 46,
        size: 6.5,
        font: italicFont,
        color: textMuted,
      });

      page2.drawText(`Open 4Cs Rule Core ${report.ruleVersion || "prototype-v1"} · Immutable University Evaluation Record`, {
        x: margin + 74,
        y: y - 58,
        size: 6.5,
        font: regularFont,
        color: textDark,
      });
    }

    // Page 2 Footer
    page2.drawLine({
      start: { x: margin, y: 40 },
      end: { x: margin + contentWidth, y: 40 },
      thickness: 0.5,
      color: borderLight,
    });

    page2.drawText(`Open 4Cs Gemstone Assessment Report · Page 2 of ${totalPages}`, {
      x: margin,
      y: 28,
      size: 7.5,
      font: regularFont,
      color: textMuted,
    });

    page2.drawText(`Commercial Research & Valuation Tool · Open 4Cs Rule ${report.ruleVersion || "v4.2"}`, {
      x: margin + contentWidth - 230,
      y: 28,
      size: 7.5,
      font: italicFont,
      color: textMuted,
    });
  }

  // =========================================================================
  // PAGE 3: CONTRIBUTING COMPARABLE MARKET REFERENCES & EVIDENCE AUDIT
  // (Only rendered when multiple contributing references are present)
  // =========================================================================
  if (page3 && hasMultipleComparables) {
    let y = 841.89 - margin;

    // Header Top Bar
    page3.drawRectangle({
      x: margin,
      y: y - 44,
      width: contentWidth,
      height: 44,
      color: darkNavy,
    });

    page3.drawText("Open 4Cs Assessment Report · Contributing Market Comparables & Evidence Audit", {
      x: margin + 16,
      y: y - 26,
      size: 11,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    page3.drawText(`Page 3 of 3`, {
      x: margin + contentWidth - boldFont.widthOfTextAtSize("Page 3 of 3", 8.5) - 16,
      y: y - 26,
      size: 8.5,
      font: boldFont,
      color: rgb(0.8, 0.85, 0.9),
    });

    y -= 56;

    // Descriptive Notice Box
    page3.drawRectangle({
      x: margin,
      y: y - 46,
      width: contentWidth,
      height: 46,
      color: bgLight,
      borderColor: borderLight,
      borderWidth: 1,
    });

    page3.drawText("AUDIT TRAIL: PEER COMPARABLE SELECTION & PRICE NORMALIZATION", {
      x: margin + 12,
      y: y - 16,
      size: 7.5,
      font: boldFont,
      color: primaryBlue,
    });

    const auditDesc =
      "The following market references directly contributed to the indicative price calculation for this evaluation. All prices were normalized to price-per-carat and converted via dated Central Bank of Sri Lanka (CBSL) exchange rates where applicable.";
    const auditLines = wrapTextLines(auditDesc, contentWidth - 24, 7.2, regularFont);
    let adY = y - 28;
    for (const al of auditLines) {
      page3.drawText(al, {
        x: margin + 12,
        y: adY,
        size: 7.2,
        font: regularFont,
        color: textMuted,
      });
      adY -= 10;
    }

    y -= 58;

    // Comparables Table Header
    const colDefs = [
      { header: "REF ID", width: 75, x: margin + 8 },
      { header: "VARIETY", width: 85, x: margin + 83 },
      { header: "WEIGHT", width: 45, x: margin + 168 },
      { header: "OBSERVED PRICE", width: 80, x: margin + 213 },
      { header: "MARKET CURRENCY", width: 65, x: margin + 293 },
      { header: "LKR / CT", width: 65, x: margin + 358 },
      { header: "SIMILARITY", width: 45, x: margin + 423 },
      { header: "MARKET BASIS", width: 40, x: margin + 468 },
    ];

    page3.drawRectangle({
      x: margin,
      y: y - 22,
      width: contentWidth,
      height: 22,
      color: rgb(0.92, 0.95, 0.99),
      borderColor: borderLight,
      borderWidth: 1,
    });

    for (const cd of colDefs) {
      page3.drawText(cd.header, {
        x: cd.x,
        y: y - 15,
        size: 6.8,
        font: boldFont,
        color: darkNavy,
      });
    }

    y -= 22;

    // Comparables Rows (Render up to 18 rows on Page 3)
    const displayItems = rawComparables.slice(0, 18);
    let rowIdx = 0;

    for (const item of displayItems) {
      const isZebra = rowIdx % 2 === 1;
      const rowHeight = 22;

      page3.drawRectangle({
        x: margin,
        y: y - rowHeight,
        width: contentWidth,
        height: rowHeight,
        color: isZebra ? bgLight : rgb(1, 1, 1),
        borderColor: borderLight,
        borderWidth: 0.5,
      });

      const refId = fitText(String(item.referenceId || "REF-COMP"), 70, 7, boldFont);
      const variety = fitText(String(item.variety || report.gemstone.variety || "Corundum"), 80, 7, regularFont);
      const weight = typeof item.caratWeight === "number" ? `${item.caratWeight.toFixed(2)} ct` : "—";
      const obsPrice =
        typeof item.referencePrice === "number"
          ? `${item.referencePrice.toLocaleString()}`
          : typeof item.pricePerCaratLkr === "number"
          ? `${Math.round(item.pricePerCaratLkr * (item.caratWeight || 1)).toLocaleString()}`
          : "—";
      const curr = String(item.currency || (item.referencePrice ? "INR" : "LKR"));
      const lkrPerCt =
        typeof item.pricePerCaratLkr === "number"
          ? `LKR ${Math.round(item.pricePerCaratLkr).toLocaleString()}`
          : typeof item.referencePrice === "number" && item.caratWeight
          ? `LKR ${Math.round((item.referencePrice * 3.585) / item.caratWeight).toLocaleString()}`
          : "—";
      const sim =
        typeof item.similarity === "number"
          ? `${item.similarity.toFixed(0)}%`
          : "—";
      const basisStr = String(item.marketContext || item.marketBasis || "Retail");

      page3.drawText(refId, { x: colDefs[0].x, y: y - 14, size: 7, font: boldFont, color: primaryBlue });
      page3.drawText(variety, { x: colDefs[1].x, y: y - 14, size: 7, font: regularFont, color: textDark });
      page3.drawText(weight, { x: colDefs[2].x, y: y - 14, size: 7, font: regularFont, color: textDark });
      page3.drawText(obsPrice, { x: colDefs[3].x, y: y - 14, size: 7, font: regularFont, color: textDark });
      page3.drawText(curr, { x: colDefs[4].x, y: y - 14, size: 7, font: regularFont, color: textMuted });
      page3.drawText(fitText(lkrPerCt, 60, 6.8, boldFont), { x: colDefs[5].x, y: y - 14, size: 6.8, font: boldFont, color: emeraldDark });
      page3.drawText(sim, { x: colDefs[6].x, y: y - 14, size: 7, font: boldFont, color: primaryBlue });
      page3.drawText(fitText(basisStr, 38, 6.5, regularFont), { x: colDefs[7].x, y: y - 14, size: 6.5, font: regularFont, color: textMuted });

      y -= rowHeight;
      rowIdx++;
    }

    if (rawComparables.length > 18) {
      page3.drawText(`+ ${rawComparables.length - 18} additional comparable records verified in Open 4Cs market benchmark database.`, {
        x: margin + 12,
        y: y - 16,
        size: 7,
        font: italicFont,
        color: textMuted,
      });
    }

    // Page 3 Footer
    page3.drawLine({
      start: { x: margin, y: 40 },
      end: { x: margin + contentWidth, y: 40 },
      thickness: 0.5,
      color: borderLight,
    });

    page3.drawText("Open 4Cs Gemstone Assessment Report · Page 3 of 3", {
      x: margin,
      y: 28,
      size: 7.5,
      font: regularFont,
      color: textMuted,
    });

    page3.drawText("Market Benchmark Reference Evidence Audit Trail", {
      x: margin + contentWidth - 210,
      y: 28,
      size: 7.5,
      font: italicFont,
      color: textMuted,
    });
  }

  return pdf.save();
}

// =========================================================================
// HELPER FUNCTIONS FOR MEASURED TEXT WRAPPING, TRUNCATION & SPACING
// =========================================================================

export function wrapTextLines(
  text: string,
  maxWidth: number,
  fontSize: number,
  font: PDFFont
): string[] {
  if (!text || typeof text !== "string") return [];
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
      if (currentLine) {
        lines.push(currentLine);
      }
      currentLine = word;
    } else {
      currentLine = candidate;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

export function fitText(
  text: string,
  maxWidth: number,
  fontSize: number,
  font: PDFFont
): string {
  if (!text || typeof text !== "string") return "";
  if (font.widthOfTextAtSize(text, fontSize) <= maxWidth) {
    return text;
  }

  let trimmed = text;
  while (trimmed.length > 0 && font.widthOfTextAtSize(`${trimmed}…`, fontSize) > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed ? `${trimmed}…` : "";
}

function formatDateShort(value: string | Date): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Sep 01, 2026";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function formatNum(val: unknown): string {
  const n = Number(val);
  if (!n || Number.isNaN(n)) return "—";
  return Number.isInteger(n) ? n.toString() : n.toFixed(2);
}

function formatMoneyNum(val: number): string {
  return Math.round(val).toLocaleString("en-US");
}

function formatVal(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value)
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getDisplayVal(value: unknown): string {
  if (typeof value === "object" && value !== null) {
    const obj = value as Record<string, unknown>;
    return String(obj.status || obj.value || obj.name || obj.type || "—");
  }
  return String(value || "—");
}
