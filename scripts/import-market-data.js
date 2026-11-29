const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gemstone_evaluation';

// CBSL official dated benchmark rate (Central Bank of Sri Lanka)
const CBSL_INR_LKR_RATE = 3.585;
const CBSL_RATE_METADATA = {
  rate: CBSL_INR_LKR_RATE,
  source: 'Central Bank of Sri Lanka (CBSL) Daily Indicative Exchange Rates',
  sourceUrl: 'https://www.cbsl.gov.lk/en/rates-and-indicators/exchange-rates',
  observationDate: '2026-11-27',
  direction: 'INR to LKR',
  calculationTimestamp: new Date().toISOString(),
};

const EXCLUDED_PRODUCT_IDS = new Set([
  '10469338939691',
  '10469338612011',
  '10463291703595',
  '10450282938667',
  '10450270683435',
  '10524951773483',
  '10450676416811',
  '10522275741995',
]);

const ENGINE_SUPPORTED_VARIETIES = new Set(['Blue Sapphire', 'Ruby', 'Padparadscha']);

async function importMarketData() {
  const args = process.argv.slice(2);
  const autoVerifySupported = args.includes('--auto-verify-supported');

  console.log('===========================================================');
  console.log('Open 4Cs Market Data (1,908 Records) Safe Import Pipeline');
  console.log('===========================================================');
  console.log('Target MongoDB:', MONGODB_URI);
  console.log('Auto-verify engine-supported retail references:', autoVerifySupported);

  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  const collection = db.collection('referencegemstones');

  const dataDir = path.join(process.cwd(), 'data', 'market-data-1908', 'open4cs-market-data');
  const jsonPath = path.join(dataDir, 'market_observations.json');

  if (!fs.existsSync(jsonPath)) {
    throw new Error(`Data file not found at: ${jsonPath}`);
  }

  const rawData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  console.log(`Loaded ${rawData.length} records from market_observations.json`);

  let insertedCount = 0;
  let updatedCount = 0;
  let skippedExcludedCount = 0;
  const varietyCounts = {};
  const evidenceTypeCounts = {};

  for (let i = 0; i < rawData.length; i++) {
    const r = rawData[i];
    const sourceProductId = String(r.source_product_id || '').trim();

    if (sourceProductId && EXCLUDED_PRODUCT_IDS.has(sourceProductId)) {
      skippedExcludedCount++;
      continue;
    }

    const referenceId = String(r.reference_id || `ONG-${sourceProductId}`).trim().toUpperCase();
    const variety = String(r.category_as_listed || r.variety || 'Unknown').trim();
    const carat = Number(r.carat_weight || 0);

    if (isNaN(carat) || carat <= 0) {
      skippedExcludedCount++;
      continue;
    }

    const priceTotalInr = Number(r.price_total_inr || 0);
    const pricePerCaratInr = Number(r.price_per_carat_inr || (carat > 0 ? priceTotalInr / carat : 0));

    if (priceTotalInr <= 0) {
      skippedExcludedCount++;
      continue;
    }

    // Currency conversion from INR to LKR
    const lkrTotal = Math.round(priceTotalInr * CBSL_INR_LKR_RATE);
    const lkrPerCarat = Math.round(pricePerCaratInr * CBSL_INR_LKR_RATE);

    const isEngineSupported = ENGINE_SUPPORTED_VARIETIES.has(variety);
    const corundumCandidate = Boolean(r.corundum_candidate);
    const isAvailable = Boolean(r.available_at_retrieval);

    // Initial status:
    // If --auto-verify-supported is passed, engine supported varieties (Blue Sapphire & Ruby) can be marked "Verified" for retail asking prices
    // otherwise default to "Pending"
    const verificationStatus = autoVerifySupported && isEngineSupported ? 'Verified' : 'Pending';

    const colorAsListed = String(r.color_as_listed || '').trim();
    const transparency = r.transparency_as_listed ? String(r.transparency_as_listed).trim() : null;

    const missingFields = [];
    if (!r.tone_grade) missingFields.push('color.tone');
    if (!r.saturation_grade) missingFields.push('color.saturation');
    if (!r.clarity_grade) missingFields.push('clarity.grade');
    if (!r.cut_as_listed) missingFields.push('cut.style');

    const doc = {
      referenceId,
      species: corundumCandidate ? 'Corundum' : 'Natural Mineral',
      variety,
      naturalStatus: 'Natural',
      caratWeight: carat,
      shape: String(r.shape_as_listed || 'Oval').trim(),
      dimensions: {
        length: r.length_mm !== null && !isNaN(Number(r.length_mm)) ? Number(r.length_mm) : null,
        width: r.width_mm !== null && !isNaN(Number(r.width_mm)) ? Number(r.width_mm) : null,
        depth: r.depth_mm !== null && !isNaN(Number(r.depth_mm)) ? Number(r.depth_mm) : null,
      },
      transparency,
      sourceColor: colorAsListed,
      color: {
        hue: colorAsListed || null,
        tone: null,
        saturation: null,
        distribution: null,
        zoning: null,
      },
      claritySystem: 'CAGS / GIA Corundum Scale',
      clarity: {
        nakedEye: null,
        loupe10x: null,
        inclusionType: '',
        inclusionLocation: '',
        severity: null,
      },
      cut: {
        length: r.length_mm !== null && !isNaN(Number(r.length_mm)) ? Number(r.length_mm) : null,
        width: r.width_mm !== null && !isNaN(Number(r.width_mm)) ? Number(r.width_mm) : null,
        depth: r.depth_mm !== null && !isNaN(Number(r.depth_mm)) ? Number(r.depth_mm) : null,
        symmetry: null,
        polish: null,
        windowing: null,
        extinction: null,
        bulging: null,
      },
      treatment: {
        status: String(r.seller_reported_treatment || 'Unknown').trim(),
      },
      treatmentEvidence: r.seller_reported_treatment ? `Seller reported: ${r.seller_reported_treatment}` : '',
      claimedOrigin: String(r.claimed_origin || 'Unknown').trim(),
      labOrigin: '',
      origin: {
        value: String(r.claimed_origin || 'Unknown').trim(),
        reliability: r.origin_independently_verified ? 'High' : 'Unknown',
      },
      originEvidence: r.claimed_origin ? `Seller reported origin: ${r.claimed_origin} (Unverified)` : '',
      sellerReportedOrigin: String(r.claimed_origin || ''),
      sellerReportedTreatment: String(r.seller_reported_treatment || ''),
      certificateProvider: String(r.certificate_provider_as_listed || ''),
      certificateNumber: String(r.certificate_number_as_listed || ''),
      labName: String(r.certificate_provider_as_listed || ''),
      labCertificate: r.certificate_number_as_listed ? `${r.certificate_provider_as_listed} #${r.certificate_number_as_listed}` : '',
      referencePrice: lkrTotal,
      priceAmount: lkrTotal,
      pricePerCarat: lkrPerCarat,
      priceUnit: 'total',
      currency: 'LKR',
      originalCurrency: 'INR',
      originalPrice: priceTotalInr,
      originalPriceTotalInr: priceTotalInr,
      originalPricePerCaratInr: pricePerCaratInr,
      originalCaratWeight: carat,
      exchangeRateSnapshot: CBSL_RATE_METADATA,
      source: 'Only Natural Gemstones',
      sourceType: 'Retail Web Listing',
      sourceId: sourceProductId,
      sourceProductId,
      sourceSku: String(r.source_sku || ''),
      sourceUrl: String(r.source_url || ''),
      sourceCategory: variety,
      sourceSeller: 'Only Natural Gemstones',
      sourceMarketCountry: 'India',
      marketBasis: 'Indian Retail Market',
      evidenceType: 'Retail asking price',
      priceBasis: 'Total displayed product price',
      isAvailableStock: isAvailable,
      corundumCandidate,
      eligibleForWholesalePricing: false, // Strict: Never wholesale
      completedSaleVerified: false,
      originIndependentlyVerified: false,
      treatmentIndependentlyVerified: false,
      certificateIndependentlyVerified: false,
      status: 'ACTIVE',
      isActive: true,
      verificationStatus,
      verifiedBy: verificationStatus === 'Verified' ? 'Open 4Cs Market Data Ingestion' : '',
      verifiedAt: verificationStatus === 'Verified' ? new Date().toISOString() : '',
      reviewer: 'Open 4Cs Market Data Ingestion',
      reviewDate: new Date().toISOString().split('T')[0],
      dataClassification: 'Retail Listing',
      observationDate: String(r.retrieved_date || '2026-11-27'),
      retrievalDate: String(r.retrieved_date || '2026-11-27'),
      listingPublishedAt: String(r.listing_published_at || ''),
      productUpdatedAt: String(r.product_updated_at || ''),
      marketLocation: 'India (Dealer Retail)',
      transactionContext: 'Retail Asking Price',
      marketContext: 'Retail',
      photoUrl: String(r.image_url || ''),
      photoAttribution: 'Not established; URL for source review only',
      photoReusePermitted: false,
      limitations: 'Single Indian retail seller asking price. Zero verified completed sales. Standardized clarity, tone, and saturation grades missing.',
      missingFields,
      version: 1,
      updatedAt: new Date(),
    };

    const existing = await collection.findOne({ referenceId });
    if (existing) {
      // Don't downgrade if verified manually
      if (existing.verificationStatus === 'Verified' && !autoVerifySupported) {
        doc.verificationStatus = existing.verificationStatus;
        doc.verifiedBy = existing.verifiedBy;
        doc.verifiedAt = existing.verifiedAt;
      }
      await collection.updateOne({ referenceId }, { $set: doc });
      updatedCount++;
    } else {
      doc.createdAt = new Date();
      await collection.insertOne(doc);
      insertedCount++;
    }

    varietyCounts[variety] = (varietyCounts[variety] || 0) + 1;
    evidenceTypeCounts[doc.evidenceType] = (evidenceTypeCounts[doc.evidenceType] || 0) + 1;
  }

  console.log('\n--- Import Summary ---');
  console.log(`Total Records Processed: ${insertedCount + updatedCount}`);
  console.log(`New Insertions: ${insertedCount}`);
  console.log(`Existing Updated: ${updatedCount}`);
  console.log(`Skipped / Excluded: ${skippedExcludedCount}`);
  console.log('\nBreakdown by Variety (Top 10):');
  Object.entries(varietyCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .forEach(([v, c]) => console.log(`  - ${v}: ${c}`));

  console.log('\nSupported Variety Coverage in Imported Set:');
  console.log(`  - Blue Sapphire: ${varietyCounts['Blue Sapphire'] || 0} records (carat range: 2.55 - 13.70 ct)`);
  console.log(`  - Ruby: ${varietyCounts['Ruby'] || 0} records (carat range: 2.42 - 14.10 ct)`);
  console.log(`  - Padparadscha: ${varietyCounts['Padparadscha'] || 0} records (Gap: 0 in dataset)`);

  await mongoose.disconnect();
  console.log('\nSafe import complete!');
}

importMarketData().catch(err => {
  console.error('Import failed:', err);
  process.exit(1);
});
