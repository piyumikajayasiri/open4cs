import { getReferenceGemstones } from "./getReferenceGemstones";
import {
  compareWithReferences,
  GemstoneForComparison,
  ReferenceForComparison,
  ReferenceGemstoneComparison,
} from "./referenceComparison";

export async function compareReferenceGemstones(
  gemstone: GemstoneForComparison
): Promise<ReferenceGemstoneComparison[]> {
  const referenceGemstones =
    await getReferenceGemstones(gemstone.variety);

  const references: ReferenceForComparison[] =
    referenceGemstones.map((reference) => ({
      _id: reference._id.toString(),
      referenceId: reference.referenceId,
      variety: reference.variety,
      caratWeight: reference.caratWeight,
      referencePrice: reference.referencePrice,
      pricePerCarat: reference.pricePerCarat ?? (reference.caratWeight > 0 ? Math.round(reference.referencePrice / reference.caratWeight) : reference.referencePrice),
      currency: reference.currency ?? "LKR",

      color: {
        hue: reference.color?.hue ?? reference.sourceColor ?? null,
        tone: reference.color?.tone ?? null,
        saturation: reference.color?.saturation ?? null,
        distribution: reference.color?.distribution ?? null,
        zoning: reference.color?.zoning ?? null,
      },

      clarity: {
        nakedEye: reference.clarity?.nakedEye ?? null,
        loupe10x: reference.clarity?.loupe10x ?? null,
        inclusionType: reference.clarity?.inclusionType ?? "",
        inclusionLocation: reference.clarity?.inclusionLocation ?? "",
        severity: reference.clarity?.severity ?? null,
        transparency: reference.transparency ?? null,
      },

      cut: {
        length: reference.cut?.length ?? reference.dimensions?.length ?? null,
        width: reference.cut?.width ?? reference.dimensions?.width ?? null,
        depth: reference.cut?.depth ?? reference.dimensions?.depth ?? null,
        symmetry: reference.cut?.symmetry ?? null,
        polish: reference.cut?.polish ?? null,
        windowing: reference.cut?.windowing ?? null,
        extinction: reference.cut?.extinction ?? null,
        bulging: reference.cut?.bulging ?? null,
        shape: reference.shape ?? null,
      },

      treatment: reference.treatment ? { status: reference.treatment.status } : undefined,
      origin: reference.origin ? { value: reference.origin.value, reliability: reference.origin.reliability } : undefined,
      dataClassification: (reference.dataClassification as string) ?? "Demo",
      transactionContext: reference.transactionContext,
      marketContext: reference.marketContext,
      source: reference.source,
      sourceUrl: reference.sourceUrl,
      sourceSeller: reference.sourceSeller,
      marketBasis: reference.marketBasis,
      evidenceType: reference.evidenceType,
      transparency: reference.transparency,
      originalPrice: reference.originalPrice,
      originalCurrency: reference.originalCurrency,
      originalPriceTotalInr: reference.originalPriceTotalInr,
      originalPricePerCaratInr: reference.originalPricePerCaratInr,
      exchangeRateSnapshot: reference.exchangeRateSnapshot,
      labCertificate: reference.labCertificate,
      labName: reference.labName,
      saleDate: reference.saleDate,
      sourceEvidence: reference.sourceEvidence,
      observationDate: reference.observationDate,
    }));

  return compareWithReferences(
    gemstone,
    references
  );
}
