import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import Evaluation from "@/models/Evaluation";
import Gemstone from "@/models/Gemstone";

if (!mongoose.models.Gemstone) {
  void Gemstone;
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid verification identifier." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const evaluation = await Evaluation.findById(id)
      .populate("gemstoneId")
      .lean();

    if (!evaluation) {
      return NextResponse.json(
        { error: "Assessment record not found in the Open 4Cs registry." },
        { status: 404 }
      );
    }

    const gem = (typeof evaluation.gemstoneId === "object" && evaluation.gemstoneId) ? evaluation.gemstoneId : {};
    const result = (typeof evaluation.result === "object" && evaluation.result) ? evaluation.result : {};
    const price = (typeof evaluation.priceSuggestion === "object" && evaluation.priceSuggestion) ? evaluation.priceSuggestion : {};
    const snapshot = (typeof evaluation.assessmentSnapshot === "object" && evaluation.assessmentSnapshot) ? evaluation.assessmentSnapshot : {};

    // Strictly sanitized public verification snapshot (NO user identity, emails, or private data)
    const publicVerificationData = {
      isVerified: true,
      evaluationId: `CEY-${id.slice(-8).toUpperCase()}`,
      internalId: id,
      timestamp: evaluation.createdAt || snapshot.timestamp || new Date().toISOString(),
      ruleVersion: evaluation.ruleVersion || "Rule v4.2 Deterministic",
      status: evaluation.status || "COMPLETED",
      gemstone: {
        variety: gem.variety || snapshot.gemstone?.variety || "Natural Sapphire",
        caratWeight: gem.caratWeight || snapshot.gemstone?.caratWeight || null,
        naturalStatus: gem.naturalStatus || "Natural",
        cutShape: gem.cut?.shape || gem.shape || "Faceted",
        dimensions: (gem.cut?.length && gem.cut?.width && gem.cut?.depth)
          ? `${gem.cut.length} × ${gem.cut.width} × ${gem.cut.depth} mm`
          : null,
        treatment: gem.treatment?.status || snapshot.gemstone?.treatment?.status || "Unknown",
        origin: gem.origin?.value || snapshot.gemstone?.origin?.value || "Unknown",
      },
      scores: {
        color: result.color?.score ?? snapshot.scores?.color ?? null,
        clarity: result.clarity?.score ?? snapshot.scores?.clarity ?? null,
        cut: result.cut?.score ?? snapshot.scores?.cut ?? null,
        carat: result.carat?.score ?? snapshot.scores?.carat ?? null,
        overall: result.overall4C?.score ?? snapshot.scores?.overall ?? null,
      },
      pricing: {
        status: price.status || "COMPLETED",
        currency: price.currency || "LKR",
        marketContext: price.marketContext || "Wholesale",
        activeEstimateState: price.activeEstimateState || "INDICATIVE_WHOLESALE",
        evidenceBasis: price.evidenceBasis || "Wholesale Completed Sales",
        formattedPriceRange: price.formattedPriceRange || (price.priceRangeLkr?.minimum && price.priceRangeLkr?.maximum
          ? `LKR ${Math.round(price.priceRangeLkr.minimum).toLocaleString()} – ${Math.round(price.priceRangeLkr.maximum).toLocaleString()}`
          : "Unavailable"),
      },
    };

    return NextResponse.json({ success: true, verification: publicVerificationData });
  } catch (error) {
    console.error("Public verification error:", error);
    return NextResponse.json(
      { error: "Server error verifying assessment record." },
      { status: 500 }
    );
  }
}
