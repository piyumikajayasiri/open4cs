import mongoose, { Schema } from "mongoose";

const ReferenceGemstoneSchema = new Schema(
  {
    referenceId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    lotId: {
      type: String,
      default: "",
      trim: true,
    },

    species: {
      type: String,
      default: "Corundum",
      trim: true,
    },

    variety: {
      type: String,
      required: true,
      trim: true,
    },

    naturalStatus: {
      type: String,
      enum: ["Natural", "Synthetic", "Lab-Grown"],
      default: "Natural",
    },

    caratWeight: {
      type: Number,
      required: true,
    },

    shape: {
      type: String,
      default: "Oval",
      trim: true,
    },

    dimensions: {
      length: { type: Number, default: null },
      width: { type: Number, default: null },
      depth: { type: Number, default: null },
    },

    sourceColor: {
      type: String,
      default: "",
    },

    transparency: {
      type: String,
      default: null,
      trim: true,
    },

    color: {
      hue: {
        type: String,
        default: null,
      },
      tone: {
        type: String,
        default: null,
      },
      saturation: {
        type: String,
        default: null,
      },
      distribution: {
        type: String,
        default: null,
      },
      zoning: {
        type: String,
        default: null,
      },
    },

    claritySystem: {
      type: String,
      default: "CAGS / GIA Corundum Scale",
    },

    clarity: {
      nakedEye: {
        type: String,
        default: null,
      },
      loupe10x: {
        type: String,
        default: null,
      },
      inclusionType: {
        type: String,
        default: "",
      },
      inclusionLocation: {
        type: String,
        default: "",
      },
      severity: {
        type: String,
        default: null,
      },
    },

    cut: {
      length: {
        type: Number,
        default: null,
      },
      width: {
        type: Number,
        default: null,
      },
      depth: {
        type: Number,
        default: null,
      },
      symmetry: {
        type: String,
        default: null,
      },
      polish: {
        type: String,
        default: null,
      },
      windowing: {
        type: String,
        default: null,
      },
      extinction: {
        type: String,
        default: null,
      },
      bulging: {
        type: String,
        default: null,
      },
    },

    treatment: {
      status: {
        type: String,
        default: "Unknown",
      },
    },

    treatmentEvidence: {
      type: String,
      default: "",
    },

    claimedOrigin: {
      type: String,
      default: "",
    },

    labOrigin: {
      type: String,
      default: "",
    },

    origin: {
      value: {
        type: String,
        default: "Unknown",
      },
      reliability: {
        type: String,
        default: "Unknown",
      },
    },

    originEvidence: {
      type: String,
      default: "",
    },

    labName: {
      type: String,
      default: "",
    },

    labReportNumber: {
      type: String,
      default: "",
    },

    labReportUrl: {
      type: String,
      default: "",
    },

    labCertificate: {
      type: String,
      default: "",
    },

    referencePrice: {
      type: Number,
      required: true,
    },

    priceAmount: {
      type: Number,
      default: null,
    },

    pricePerCarat: {
      type: Number,
      default: null,
    },

    priceUnit: {
      type: String,
      enum: ["total", "per_carat"],
      default: "total",
    },

    currency: {
      type: String,
      required: true,
      default: "LKR",
    },

    feesDisclosed: {
      type: String,
      default: "",
    },

    taxesDisclosed: {
      type: String,
      default: "",
    },

    netPrice: {
      type: Number,
      default: null,
    },

    source: {
      type: String,
      default: "Desk",
    },

    sourceType: {
      type: String,
      default: "Desk",
    },

    sourceUrl: {
      type: String,
      default: "",
    },

    publisher: {
      type: String,
      default: "",
    },

    evidenceNotes: {
      type: String,
      default: "",
    },

    evidenceAttachments: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    verificationStatus: {
      type: String,
      enum: ["Draft", "Pending", "Verified", "Rejected", "Archived"],
      default: "Pending",
    },

    rejectionReason: {
      type: String,
      default: "",
    },

    verifiedBy: {
      type: String,
      default: "",
    },

    verifiedAt: {
      type: String,
      default: "",
    },

    reviewer: {
      type: String,
      default: "",
    },

    reviewDate: {
      type: String,
      default: "",
    },

    dataClassification: {
      type: String,
      enum: ["Real", "Demo", "Retail Listing"],
      default: "Demo",
      required: true,
    },

    sourceId: {
      type: String,
      default: "",
    },

    sourceProductId: {
      type: String,
      default: "",
    },

    sourceSku: {
      type: String,
      default: "",
    },

    sourceCategory: {
      type: String,
      default: "",
    },

    sourceSeller: {
      type: String,
      default: "",
    },

    sourceMarketCountry: {
      type: String,
      default: "Sri Lanka",
    },

    marketBasis: {
      type: String,
      default: "Sri Lanka Wholesale Market",
    },

    evidenceType: {
      type: String,
      default: "Completed wholesale sale",
    },

    priceBasis: {
      type: String,
      default: "Total transaction price",
    },

    isAvailableStock: {
      type: Boolean,
      default: true,
    },

    corundumCandidate: {
      type: Boolean,
      default: false,
    },

    eligibleForWholesalePricing: {
      type: Boolean,
      default: false,
    },

    completedSaleVerified: {
      type: Boolean,
      default: false,
    },

    originIndependentlyVerified: {
      type: Boolean,
      default: false,
    },

    treatmentIndependentlyVerified: {
      type: Boolean,
      default: false,
    },

    certificateIndependentlyVerified: {
      type: Boolean,
      default: false,
    },

    sellerReportedTreatment: {
      type: String,
      default: "",
    },

    sellerReportedOrigin: {
      type: String,
      default: "",
    },

    certificateProvider: {
      type: String,
      default: "",
    },

    certificateNumber: {
      type: String,
      default: "",
    },

    originalPriceTotalInr: {
      type: Number,
      default: null,
    },

    originalPricePerCaratInr: {
      type: Number,
      default: null,
    },

    listingPublishedAt: {
      type: String,
      default: "",
    },

    productUpdatedAt: {
      type: String,
      default: "",
    },

    exchangeRateSnapshot: {
      rate: { type: Number, default: null },
      source: { type: String, default: "" },
      observationDate: { type: String, default: "" },
      direction: { type: String, default: "" },
      calculationTimestamp: { type: String, default: "" },
    },

    sourceEvidence: {
      type: String,
      default: "",
    },

    observationDate: {
      type: String,
      default: "",
    },

    saleDate: {
      type: String,
      default: "",
    },

    listingDate: {
      type: String,
      default: "",
    },

    retrievalDate: {
      type: String,
      default: "",
    },

    marketLocation: {
      type: String,
      default: "",
    },

    transactionContext: {
      type: String,
      enum: [
        "Completed Sale",
        "Auction Hammer",
        "Auction Realised (With Premium)",
        "Retail Asking Price",
        "Dealer Quotation",
        "Guide Estimate",
        "Demonstration Data",
        "Dealer Estimate",
      ],
      default: "Dealer Estimate",
    },

    marketContext: {
      type: String,
      enum: ["Wholesale", "Retail", "Auction"],
      default: "Wholesale",
    },

    originalCurrency: {
      type: String,
      default: "LKR",
    },

    originalPrice: {
      type: Number,
      default: null,
    },

    originalCaratWeight: {
      type: Number,
      default: null,
    },

    photoUrl: {
      type: String,
      default: "",
    },

    photoAttribution: {
      type: String,
      default: "",
    },

    photoReusePermitted: {
      type: Boolean,
      default: true,
    },

    limitations: {
      type: String,
      default: "",
    },

    missingFields: {
      type: [String],
      default: [],
    },

    version: {
      type: Number,
      default: 1,
    },

    previousVersionId: {
      type: Schema.Types.ObjectId,
      ref: "ReferenceGemstone",
      default: null,
    },

    overallScore: {
      type: Number,
      default: null,
    },

    qualityGrade: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

ReferenceGemstoneSchema.index({ variety: 1, dataClassification: 1, verificationStatus: 1 });
ReferenceGemstoneSchema.index({ referenceId: 1 }, { unique: true, sparse: true });

const ReferenceGemstone =
  mongoose.models.ReferenceGemstone ||
  mongoose.model("ReferenceGemstone", ReferenceGemstoneSchema);

export default ReferenceGemstone;
