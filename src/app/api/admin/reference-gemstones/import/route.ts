import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { connectDB } from "@/lib/mongodb";
import ReferenceGemstone from "@/models/ReferenceGemstone";
import AuditLog from "@/models/AuditLog";
import { convertInrToLkr } from "@/lib/currency/exchangeRate";

async function checkAdmin(req?: NextRequest) {
  const user = await getCurrentUser(req);
  if (!user || user.role !== "CAGS_ADMIN") {
    return null;
  }
  return user;
}

export type ImportRow = Record<string, unknown>;

export interface RowValidationResult {
  rowIndex: number;
  referenceId: string;
  variety: string;
  caratWeight: number;
  referencePrice: number;
  pricePerCarat: number;
  currency: string;
  dataClassification: string;
  transactionContext: string;
  marketContext: string;
  isValid: boolean;
  isDuplicate: boolean;
  duplicateReason?: string;
  isExcluded?: boolean;
  exclusionReason?: string;
  errors: string[];
  row: ImportRow;
}

const EXCLUDED_SOURCE_PRODUCT_IDS = new Set([
  "10469338939691",
  "10469338612011",
  "10463291703595",
  "10450282938667",
  "10450270683435",
  "10524951773483",
  "10450676416811",
  "10522275741995",
]);

function normalizeCsvHeader(header: string): string {
  const key = header
    .replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const aliases: Record<string, string> = {
    referenceid: "reference_id",
    refid: "refId",
    sourceproductid: "source_product_id",
    variety: "variety",
    category: "category",
    categoryaslisted: "category_as_listed",
    carat: "carat",
    caratct: "carat",
    caratweight: "carat_weight",
    referenceprice: "referencePrice",
    price: "price",
    pricelkr: "price",
    priceinr: "price",
    priceamount: "priceAmount",
    pricetotalinr: "price_total_inr",
    pricetotallkr: "price_total_lkr",
    pricepercarat: "pricePerCarat",
    pricepercaratlkr: "pricePerCarat",
    pricepercaratinr: "price_per_carat_inr",
    priceperct: "pricePerCt",
    priceperctlkr: "pricePerCt",
    priceperctinr: "pricePerCt",
    currency: "currency",
  };
  return aliases[key] || header.replace(/^\uFEFF/, "").trim();
}

function parseCsv(csvText: string): ImportRow[] {
  // Parse records with quote awareness so commas and line breaks inside quoted
  // spreadsheet cells do not shift the values into the wrong columns.
  const text = csvText.replace(/^\uFEFF/, "");
  const records: string[][] = [];
  let record: string[] = [];
  let field = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (insideQuotes && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      record.push(field.trim());
      field = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      record.push(field.trim());
      if (record.some((value) => value !== "")) records.push(record);
      record = [];
      field = "";
    } else {
      field += char;
    }
  }

  record.push(field.trim());
  if (record.some((value) => value !== "")) records.push(record);
  if (records.length < 2) return [];

  const headers = records[0].map(normalizeCsvHeader);
  return records.slice(1).map((values) => {
    const row: ImportRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? "";
    });
    return row;
  });
}

function parseImportNumber(value: unknown): number {
  if (typeof value === "number") return value;
  const normalized = String(value ?? "")
    .trim()
    .replace(/,/g, "");
  return normalized === "" ? 0 : Number(normalized);
}

export async function POST(request: NextRequest) {
  try {
    const admin = await checkAdmin(request);
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "CAGS Admin access required." },
        { status: 403 },
      );
    }

    await connectDB();
    const body = await request.json();
    const mode = body.mode === "commit" ? "commit" : "preview";
    let rows: ImportRow[] = [];

    if (Array.isArray(body.records)) {
      rows = body.records;
    } else if (typeof body.csvData === "string") {
      rows = parseCsv(body.csvData);
    } else {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid payload: provide 'records' array or 'csvData' string.",
        },
        { status: 400 },
      );
    }

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, message: "No data rows found in import payload." },
        { status: 400 },
      );
    }

    // Existing IDs for duplicate checking
    const existingRefs = await ReferenceGemstone.find(
      {},
      {
        referenceId: 1,
        variety: 1,
        caratWeight: 1,
        referencePrice: 1,
        verificationStatus: 1,
        verifiedBy: 1,
        verifiedAt: 1,
      },
    ).lean();
    const existingIdMap = new Map<
      string,
      {
        referenceId?: string;
        verificationStatus?: string;
        verifiedBy?: string;
        verifiedAt?: string;
      }
    >();

    for (const er of existingRefs) {
      if (er.referenceId) {
        existingIdMap.set(
          String(er.referenceId).toUpperCase().trim(),
          er as {
            referenceId?: string;
            verificationStatus?: string;
            verifiedBy?: string;
            verifiedAt?: string;
          },
        );
      }
    }

    const batchSeenIds = new Set<string>();
    const validatedRows: RowValidationResult[] = [];
    const docsToUpsert: Record<string, unknown>[] = [];
    let skippedExcludedCount = 0;

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const rowErrors: string[] = [];
      let isDuplicate = false;
      let duplicateReason = "";

      // 1. Normalize identifiers and source tracking
      const sourceProductId = String(
        r.source_product_id || r.sourceProductId || "",
      ).trim();
      const rawRefId = String(
        r.reference_id ||
          r.referenceId ||
          (sourceProductId ? `ONG-${sourceProductId}` : "") ||
          r.refId ||
          r.recordId ||
          `REF-IMP-${Date.now()}-${i + 1}`,
      )
        .trim()
        .toUpperCase();

      // Check exclusion list (services/settings/demo records)
      if (sourceProductId && EXCLUDED_SOURCE_PRODUCT_IDS.has(sourceProductId)) {
        skippedExcludedCount++;
        validatedRows.push({
          rowIndex: i + 1,
          referenceId: rawRefId,
          variety: String(r.category_as_listed || r.variety || "Excluded"),
          caratWeight: Number(r.carat_weight || r.caratWeight || 0),
          referencePrice: 0,
          pricePerCarat: 0,
          currency: "INR",
          dataClassification: "Retail Listing",
          transactionContext: "Retail Asking Price",
          marketContext: "Retail",
          isValid: false,
          isDuplicate: false,
          isExcluded: true,
          exclusionReason:
            "Service/settings, multiple variants, or invalid weight/price record",
          errors: ["Excluded: non-gemstone product or service listing."],
          row: r,
        });
        continue;
      }

      const variety = String(
        r.category_as_listed || r.variety || r.category || "Blue Sapphire",
      ).trim();

      const carat = Number(r.carat_weight ?? r.caratWeight ?? r.carat ?? 0);
      const rawCurrency = String(
        r.currency || (r.price_total_lkr !== undefined ? "LKR" : "INR"),
      )
        .toUpperCase()
        .trim();

      let rawTotal = Number(
        r.price_total_lkr ??
          r.referencePrice ??
          r.price ??
          r.priceAmount ??
          r.price_total_inr ??
          0,
      );
      let rawPerCarat = Number(
        r.price_per_carat_lkr ??
          r.pricePerCarat ??
          r.pricePerCt ??
          r.price_per_carat_inr ??
          0,
      );

      if (!Number.isFinite(carat) || carat <= 0) {
        rowErrors.push("Carat weight must be a positive number.");
      }

      if (
        (!Number.isFinite(rawTotal) || rawTotal <= 0) &&
        Number.isFinite(rawPerCarat) &&
        rawPerCarat > 0 &&
        carat > 0
      ) {
        rawTotal = Math.round(rawPerCarat * carat);
      } else if (
        (!Number.isFinite(rawPerCarat) || rawPerCarat <= 0) &&
        Number.isFinite(rawTotal) &&
        rawTotal > 0 &&
        carat > 0
      ) {
        rawPerCarat = Math.round(rawTotal / carat);
      }

      if (!Number.isFinite(rawTotal) || rawTotal <= 0) {
        rowErrors.push(
          "Reference price or price per carat is required and must be positive.",
        );
      }

      // Check duplicate ID inside batch
      if (batchSeenIds.has(rawRefId)) {
        isDuplicate = true;
        duplicateReason = `Duplicate Reference ID '${rawRefId}' within this batch.`;
      } else {
        batchSeenIds.add(rawRefId);
      }

      // Check existing in DB
      const existingInDb = existingIdMap.has(rawRefId);
      if (existingInDb && !isDuplicate) {
        isDuplicate = true;
        duplicateReason = `Reference ID '${rawRefId}' already exists in database (will be updated on commit).`;
      }

      // 2. Currency conversion & provenance snapshot
      let lkrReferencePrice = rawTotal;
      let lkrPricePerCarat = rawPerCarat;
      let exchangeRateSnapshot: Record<string, unknown> | null = null;
      let effectiveCurrency = rawCurrency;

      if (rawCurrency === "INR") {
        const inrConv = convertInrToLkr(rawTotal);
        if (inrConv) {
          lkrReferencePrice = inrConv.convertedAmountLkr;
          lkrPricePerCarat = Math.round(rawPerCarat * inrConv.rate);
          effectiveCurrency = "LKR";
          exchangeRateSnapshot = {
            rate: inrConv.rate,
            source: inrConv.source,
            observationDate: inrConv.asOfDate,
            direction: inrConv.direction,
            calculationTimestamp: inrConv.calculationTimestamp,
          };
        }
      } else if (
        rawCurrency === "LKR" &&
        (r.original_price_total_inr !== undefined ||
          r.exchange_rate_inr_to_lkr !== undefined)
      ) {
        exchangeRateSnapshot = {
          rate: Number(r.exchange_rate_inr_to_lkr ?? 3.585),
          source: String(
            r.exchange_rate_source ||
              "Central Bank of Sri Lanka (CBSL) Daily Indicative Exchange Rates",
          ),
          observationDate: String(r.exchange_rate_date || "2026-11-27"),
          direction: "INR to LKR",
          calculationTimestamp: new Date().toISOString(),
        };
      }

      // 3. Evidence classification & metadata preservation
      const isFullRecordPayload =
        Boolean(r.dataClassification) ||
        Boolean(r.marketContext) ||
        typeof r.eligibleForWholesalePricing === "boolean" ||
        (typeof r.color === "object" && r.color !== null);

      const evidenceType = String(
        r.evidence_type ||
          r.evidenceType ||
          (r.marketContext === "Wholesale"
            ? "Wholesale trade observation"
            : "Retail asking price"),
      );
      const transactionContext = String(
        r.transactionContext ||
          (evidenceType === "Retail asking price"
            ? "Retail Asking Price"
            : "Completed Sale"),
      );
      const marketContext = String(
        r.marketContext ||
          (evidenceType === "Retail asking price" ? "Retail" : "Wholesale"),
      );
      const dataClassification = String(
        r.dataClassification ||
          (marketContext === "Retail" ? "Retail Listing" : "Trade Record"),
      );

      // 4. Detailed attributes (preserve null for missing values)
      const colorAsListed = String(
        r.color_as_listed || r.sourceColor || "",
      ).trim();
      const transparencyAsListed =
        r.transparency_as_listed !== undefined &&
        r.transparency_as_listed !== null &&
        String(r.transparency_as_listed).trim() !== ""
          ? String(r.transparency_as_listed).trim()
          : typeof r.transparency === "string" && r.transparency.trim() !== ""
            ? r.transparency.trim()
            : null;

      const shapeAsListed = String(
        r.shape_as_listed || r.shape || "Oval",
      ).trim();
      const cutAsListed = String(r.cut_as_listed || "").trim();

      const rDimensions = (
        typeof r.dimensions === "object" && r.dimensions !== null
          ? r.dimensions
          : {}
      ) as Record<string, unknown>;
      const lengthMm =
        r.length_mm !== undefined &&
        r.length_mm !== null &&
        !isNaN(Number(r.length_mm))
          ? Number(r.length_mm)
          : rDimensions.length !== undefined && rDimensions.length !== null
            ? Number(rDimensions.length)
            : Number(r.length) || null;
      const widthMm =
        r.width_mm !== undefined &&
        r.width_mm !== null &&
        !isNaN(Number(r.width_mm))
          ? Number(r.width_mm)
          : rDimensions.width !== undefined && rDimensions.width !== null
            ? Number(rDimensions.width)
            : Number(r.width) || null;
      const depthMm =
        r.depth_mm !== undefined &&
        r.depth_mm !== null &&
        !isNaN(Number(r.depth_mm))
          ? Number(r.depth_mm)
          : rDimensions.depth !== undefined && rDimensions.depth !== null
            ? Number(rDimensions.depth)
            : Number(r.depth) || null;

      const rOrigin = (
        typeof r.origin === "object" && r.origin !== null ? r.origin : {}
      ) as Record<string, unknown>;
      const rTreatment = (
        typeof r.treatment === "object" && r.treatment !== null
          ? r.treatment
          : {}
      ) as Record<string, unknown>;
      const claimedOrigin = String(
        r.claimed_origin || r.claimedOrigin || rOrigin.value || "",
      ).trim();
      const sellerTreatment = String(
        r.seller_reported_treatment ||
          r.sellerReportedTreatment ||
          rTreatment.status ||
          "",
      ).trim();

      const certProvider = String(
        r.certificate_provider_as_listed ||
          r.certificateProvider ||
          r.labName ||
          "",
      ).trim();
      const certNumber = String(
        r.certificate_number_as_listed || r.certificateNumber || "",
      ).trim();

      const corundumCandidate =
        r.corundum_candidate !== undefined
          ? Boolean(
              r.corundum_candidate === true ||
              String(r.corundum_candidate).toLowerCase() === "true",
            )
          : Boolean(r.corundumCandidate ?? false);

      const availableAtRetrieval =
        r.available_at_retrieval !== undefined
          ? Boolean(
              r.available_at_retrieval === true ||
              String(r.available_at_retrieval).toLowerCase() === "true",
            )
          : Boolean(r.isAvailableStock ?? true);

      // Track missing standardized grading fields
      const missingFields: string[] = Array.isArray(r.missingFields)
        ? (r.missingFields as string[])
        : [];
      if (!Array.isArray(r.missingFields)) {
        if (!r.tone_grade) missingFields.push("color.tone");
        if (!r.saturation_grade) missingFields.push("color.saturation");
        if (!r.clarity_grade) missingFields.push("clarity.grade");
        if (!cutAsListed) missingFields.push("cut.style");
      }

      const isValid = rowErrors.length === 0;

      validatedRows.push({
        rowIndex: i + 1,
        referenceId: rawRefId,
        variety,
        caratWeight: carat,
        referencePrice: lkrReferencePrice,
        pricePerCarat: lkrPricePerCarat,
        currency: effectiveCurrency,
        dataClassification,
        transactionContext,
        marketContext,
        isValid,
        isDuplicate,
        duplicateReason: isDuplicate ? duplicateReason : undefined,
        errors: rowErrors,
        row: r,
      });

      if (isValid) {
        if (isFullRecordPayload) {
          // Preserve complete exported ReferenceGemstone attributes accurately (strip DB-internal _id/__v)
          const { _id: _omitId, __v: _omitV, ...restRecord } = r;
          void _omitId;
          void _omitV;
          const preservedVerification = body.autoVerify
            ? "Verified"
            : String(r.verificationStatus || "Pending");
          docsToUpsert.push({
            ...restRecord,
            referenceId: rawRefId,
            species: String(r.species || "Corundum"),
            variety,
            naturalStatus: String(r.naturalStatus || "Natural"),
            caratWeight: carat,
            shape: shapeAsListed,
            referencePrice: lkrReferencePrice,
            priceAmount: Number(r.priceAmount ?? lkrReferencePrice),
            pricePerCarat: lkrPricePerCarat,
            currency: effectiveCurrency,
            verificationStatus: preservedVerification,
            verifiedBy: body.autoVerify
              ? admin.name || "CAGS Admin"
              : String(r.verifiedBy || ""),
            verifiedAt: body.autoVerify
              ? new Date().toISOString()
              : String(r.verifiedAt || ""),
            isActive: r.isActive !== undefined ? Boolean(r.isActive) : true,
            status: String(r.status || "ACTIVE"),
          });
        } else {
          docsToUpsert.push({
            referenceId: rawRefId,
            species: String(r.species || "Corundum"),
            variety,
            naturalStatus: "Natural",
            caratWeight: carat,
            shape: shapeAsListed,
            dimensions: {
              length: lengthMm,
              width: widthMm,
              depth: depthMm,
            },
            transparency: transparencyAsListed,
            sourceColor: colorAsListed,
            color: {
              hue: colorAsListed || null,
              tone: null,
              saturation: null,
              distribution: null,
              zoning: null,
            },
            claritySystem: "CAGS / GIA Corundum Scale",
            clarity: {
              nakedEye: null,
              loupe10x: null,
              inclusionType: "",
              inclusionLocation: "",
              severity: null,
            },
            cut: {
              length: lengthMm,
              width: widthMm,
              depth: depthMm,
              symmetry: null,
              polish: null,
              windowing: null,
              extinction: null,
              bulging: null,
            },
            treatment: {
              status: sellerTreatment || "Unknown",
            },
            treatmentEvidence: sellerTreatment
              ? `Seller reported: ${sellerTreatment}`
              : "",
            claimedOrigin: claimedOrigin || "Unknown",
            labOrigin: "",
            origin: {
              value: claimedOrigin || "Unknown",
              reliability: r.origin_independently_verified ? "High" : "Unknown",
            },
            originEvidence: claimedOrigin
              ? `Seller reported origin: ${claimedOrigin} (Unverified)`
              : "",
            sellerReportedOrigin: claimedOrigin,
            sellerReportedTreatment: sellerTreatment,
            certificateProvider: certProvider,
            certificateNumber: certNumber,
            labName: certProvider,
            labCertificate: certNumber ? `${certProvider} #${certNumber}` : "",
            referencePrice: lkrReferencePrice,
            priceAmount: lkrReferencePrice,
            pricePerCarat: lkrPricePerCarat,
            priceUnit: "total",
            currency: effectiveCurrency,
            originalCurrency: String(
              r.original_currency || r.originalCurrency || rawCurrency,
            ),
            originalPrice: Number(
              r.original_price_total_inr ?? r.originalPrice ?? rawTotal,
            ),
            originalPriceTotalInr:
              r.original_price_total_inr !== undefined
                ? Number(r.original_price_total_inr)
                : rawCurrency === "INR"
                  ? rawTotal
                  : null,
            originalPricePerCaratInr:
              r.original_price_per_carat_inr !== undefined
                ? Number(r.original_price_per_carat_inr)
                : rawCurrency === "INR"
                  ? rawPerCarat
                  : null,
            originalCaratWeight: carat,
            exchangeRateSnapshot,
            source: String(r.source || "Sri Lanka Gem Market"),
            sourceType: String(r.sourceType || "Sri Lankan Market Listing"),
            sourceId: sourceProductId,
            sourceProductId,
            sourceSku: String(r.source_sku || r.sourceSku || ""),
            sourceUrl: String(r.source_url || r.sourceUrl || ""),
            sourceCategory: String(
              r.category_as_listed || r.sourceCategory || variety,
            ),
            sourceSeller: String(
              r.sourceSeller || r.source || "Sri Lanka Gem Market",
            ),
            sourceMarketCountry: String(
              r.market_country || r.sourceMarketCountry || "Sri Lanka",
            ),
            marketBasis: String(r.marketBasis || "Sri Lankan Market"),
            evidenceType,
            priceBasis: String(
              r.price_basis || "Total displayed product price",
            ),
            isAvailableStock: availableAtRetrieval,
            corundumCandidate,
            eligibleForWholesalePricing: false, // Strict: Retail asking prices are NEVER eligible for wholesale pricing
            completedSaleVerified: false,
            originIndependentlyVerified: false,
            treatmentIndependentlyVerified: false,
            certificateIndependentlyVerified: false,
            status: "ACTIVE",
            isActive: true,
            verificationStatus: body.autoVerify ? "Verified" : "Pending",
            verifiedBy: body.autoVerify ? admin.name || "CAGS Admin" : "",
            verifiedAt: body.autoVerify ? new Date().toISOString() : "",
            reviewer: admin.name || "CAGS Admin",
            reviewDate: new Date().toISOString().split("T")[0],
            dataClassification,
            observationDate: String(
              r.retrieved_date || new Date().toISOString().split("T")[0],
            ),
            retrievalDate: String(
              r.retrieved_date || new Date().toISOString().split("T")[0],
            ),
            listingPublishedAt: String(r.listing_published_at || ""),
            productUpdatedAt: String(r.product_updated_at || ""),
            marketLocation: String(
              r.marketLocation ||
                (String(
                  r.market_country || r.sourceMarketCountry || "Sri Lanka",
                ) === "Sri Lanka"
                  ? "Sri Lanka (Dealer Market)"
                  : `${String(r.market_country || r.sourceMarketCountry)} (Dealer Market)`),
            ),
            transactionContext,
            marketContext,
            photoUrl: String(r.image_url || r.photoUrl || ""),
            photoAttribution: String(
              r.image_reuse_permission ||
                "Not established; URL for source review only",
            ),
            photoReusePermitted: false,
            limitations:
              "Sri Lankan market retail asking price listing. Zero verified completed wholesale sales. Standardized clarity, tone, and saturation grades missing.",
            missingFields,
            version: 1,
          });
        }
      }
    }

    if (mode === "preview") {
      const validCount = validatedRows.filter(
        (r) => r.isValid && !r.isDuplicate && !r.isExcluded,
      ).length;
      const errorCount = validatedRows.filter(
        (r) => !r.isValid && !r.isExcluded,
      ).length;
      const duplicateCount = validatedRows.filter((r) => r.isDuplicate).length;

      return NextResponse.json({
        success: true,
        mode: "preview",
        totalRows: rows.length,
        validCount,
        errorCount,
        duplicateCount,
        skippedExcludedCount,
        validatedRows: validatedRows.slice(0, 100), // return first 100 for preview response
      });
    }

    // Commit mode: fast repeatable bulkWrite upsert on referenceId
    let insertedCount = 0;
    let updatedCount = 0;
    const bulkOps = [];

    for (const doc of docsToUpsert) {
      const refKey = String(doc.referenceId).toUpperCase().trim();
      const existing = existingIdMap.get(refKey);
      const updatePayload = { ...doc };

      if (existing) {
        if (existing.verificationStatus === "Verified" && !body.autoVerify) {
          updatePayload.verificationStatus = existing.verificationStatus;
          updatePayload.verifiedBy =
            existing.verifiedBy || updatePayload.verifiedBy;
          updatePayload.verifiedAt =
            existing.verifiedAt || updatePayload.verifiedAt;
        }
        updatedCount++;
      } else {
        insertedCount++;
      }

      bulkOps.push({
        updateOne: {
          filter: { referenceId: doc.referenceId },
          update: { $set: updatePayload },
          upsert: true,
        },
      });
    }

    if (bulkOps.length > 0) {
      await ReferenceGemstone.bulkWrite(bulkOps, { ordered: false });
    }

    try {
      await AuditLog.create({
        action: "BULK_IMPORT_MARKET_EVIDENCE",
        entityType: "ReferenceGemstone",
        performedBy: admin.id,
        userEmail: admin.email,
        details: {
          totalRows: rows.length,
          insertedCount,
          updatedCount,
          skippedExcludedCount,
          evidenceType: "Retail asking price",
          sourceMarket: "Sri Lanka",
        },
        timestamp: new Date(),
      });
    } catch (logErr) {
      console.error("Audit log creation error:", logErr);
    }

    return NextResponse.json({
      success: true,
      mode: "commit",
      message: `Market data import completed successfully: ${insertedCount} inserted, ${updatedCount} updated, ${skippedExcludedCount} excluded.`,
      insertedCount,
      updatedCount,
      skippedExcludedCount,
      totalProcessed: docsToUpsert.length,
    });
  } catch (error) {
    console.error("Bulk import references error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to process reference import." },
      { status: 500 },
    );
  }
}
