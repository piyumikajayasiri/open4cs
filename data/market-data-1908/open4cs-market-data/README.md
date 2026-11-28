# Open 4Cs market observations

Collected on 27 November 2026.

## Contents

- `market_observations.csv` and `.json` contain the same 1,908 unique priced product observations.
- `corundum_observations.csv` contains a subset of 633 sapphire/ruby-category candidates. Do not import both CSV files as separate records.
- `coverage.csv` gives counts, available stock, carat ranges, and dimensions coverage by the seller's category.
- `validation_summary.json` records extraction checks and limitations.
- `excluded_products.csv` identifies eight omitted services, settings, or demo items.
- `SOURCE_REGISTER.md` records researched sources and which supplied this batch.
- `ANTIGRAVITY_IMPORT_PROMPT.txt` explains integration and the required pricing basis.

## What the data supports

These are public retail asking-price observations from one Indian dealer, Only Natural Gemstones. Prices are stored in INR. There are zero independently verified completed sales or wholesale transactions in this package. Product availability is a stock flag, and an unavailable item does not prove a sale at the displayed price.

The public product feed returned 1,916 unique products across eight populated pages. Two subsequent pages were empty. Excluding eight non-stone/demo products left 1,908 records, of which 1,733 were marked available. The corundum subset contains 567 available records. Counts are a retrieval snapshot and can change with inventory.

Each retained record has a positive displayed price and carat weight, product identifier, source URL, source SKU where present, and calculated INR price per carat. All 1,251 dimensional triples are source-reported. Treatment, origin, certificate information, colour, shape, and transparency are seller statements extracted from individual-item text. Laboratory documents were not independently authenticated.

Use this batch as a review queue and as potential evidence for an explicitly labelled indicative retail asking-price model. An Indian seller's price becomes a Sri Lankan rupee amount only through currency conversion. Conversion alone does not make it a Sri Lankan wholesale price.

## Coverage limitations

The batch has 279 yellow sapphires, 242 blue sapphires, 62 rubies, 21 white sapphires, 10 star rubies, 10 Pitambari, four pink sapphires, three purple sapphires, one colour-changing sapphire and one Neelambari. Category names follow the source. Review trade-category mappings before use.

Blue sapphires range from 2.55 to 13.70 ct. Ruby records range from 2.42 to 14.10 ct. Pink sapphire coverage is four stones from 3.47 to 6.33 ct. There are zero records explicitly classified as Padparadscha or star sapphire. These gaps are important for small stones and rare varieties.

The wider 42 categories also include pearls, coral, and other materials beyond the current Open 4Cs scope. Adding these records does not establish a validated evaluation method for those materials.

Standardized clarity, tone, and saturation grades are unknown and deliberately blank. Transparency is a different property from clarity. General marketing descriptions of an origin were excluded from item attributes. Seller-reported treatment and origin must not be converted into independently verified claims.

The seller focuses on an astrology-oriented retail market. Source, customer segment, stock selection, cut quality, and undisclosed characteristics can bias prices. An apparent numerical relationship learned from this one catalogue is not validated pricing accuracy for Sri Lankan trade.

## Import and use

Import using `reference_id` as a stable upsert key. Treat the full JSON as the authoritative typed version. CSV booleans are written as True/False and require explicit parsing. Blank CSV values mean unknown. Preserve original currency and source values.

All rows start at Pending Review and are ineligible for wholesale pricing. Approval should distinguish review of a listing from verification of a completed transaction. Preserve source classification after review.

Use available stock for a current asking-price comparison. Keep unavailable observations in a historical listing pool with unknown sale status. `listing_published_at` and `product_updated_at` are product metadata, not transaction dates.

For every calculation, record its market basis, selected references, currency conversion, missing-input handling, method version, and uncertainty. A source-supported asking estimate may be useful where wholesale evidence is absent. If coverage is inadequate for the specific stone, display the missing evidence and request review. A price for every possible input cannot be validated from this dataset.

Do not invent missing 4C grades, generate synthetic records as real sales, or use a fixed retail-to-wholesale discount without validated evidence. Preserve existing historical reports and the original price snapshots.

## Provenance and reuse

The deliverable contains factual fields extracted from public listings, source links, and original processing notes. It omits source descriptions, marketing text, and downloaded photographs. Image URLs are included only to locate the original listing image during review. Image reproduction permission has not been established. No open-data licence for the source catalogue was confirmed. Check source permissions before commercial redistribution or ongoing bulk collection.

## Checks performed

Validated unique source IDs, positive numeric weights and prices, total-price/per-carat arithmetic, explicit INR handling, and wholesale exclusion flags. Confirmed INR from a product page's structured `priceCurrency` and storefront currency configuration. Raw catalogue product counts and category summaries were checked programmatically.

These checks establish extraction consistency. Model accuracy, laboratory claims, and completed-sale prices remain unverified. No changes have been applied to your live application or database.
