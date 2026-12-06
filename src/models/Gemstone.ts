import mongoose, { Schema, Document, Model } from "mongoose";

export type GemstoneStatus = "ACTIVE" | "INACTIVE";

export interface IGemstone extends Document {
  userId?: mongoose.Types.ObjectId | string;
  code?: string;
  stoneId?: string;
  name?: string;
  species?: string;
  supportedShapes?: string[];
  supportedHues?: string[];
  evaluationVariety?: string;
  supportedOrigin?: string;
  description?: string;
  status?: GemstoneStatus | string;

  variety?: string;
  caratWeight?: number;
  
  color?: {
    hue?: string;
    tone?: string;
    saturation?: string;
    distribution?: string;
    zoning?: string;
  };
  
  clarity?: {
    nakedEye?: string;
    loupe10x?: string;
    inclusionType?: string;
    inclusionLocation?: string;
    severity?: string;
  };
  
  cut?: {
    length?: number;
    width?: number;
    depth?: number;
    symmetry?: string;
    polish?: string;
    windowing?: string;
    extinction?: string;
    bulging?: string;
  };
  
  treatment?: {
    status?: string;
    type?: string;
  };
  
  origin?: {
    value?: string;
    reliability?: string;
  };

  informationReliability?: {
    measurements?: string;
    treatment?: string;
    origin?: string;
  };
  photoUrl?: string;
  naturalStatus?: string;
  createdAt: Date;
  updatedAt: Date;
}

const gemstoneSchema = new Schema<IGemstone>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      index: true,
      default: null,
    },
    code: {
      type: String,
      trim: true,
    },
    stoneId: {
      type: String,
      trim: true,
      default: "",
    },
    name: {
      type: String,
      trim: true,
    },
    species: {
      type: String,
      trim: true,
    },
    supportedShapes: {
      type: [String],
      default: [],
    },
    supportedOrigin: {
      type: String,
      trim: true,
      default: "Sri Lanka",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
    variety: {
      type: String,
      required: false,
      trim: true,
    },

    caratWeight: {
      type: Number,
      required: false,
      min: 0,
    },
    
    color: {
      hue: String,
      tone: String,
      saturation: String,
      distribution: String,
      zoning: String,
    },
    
    clarity: {
      nakedEye: String,
      loupe10x: String,
      inclusionType: String,
      inclusionLocation: String,
      severity: String,
    },
    
    cut: {
      length: Number,
      width: Number,
      depth: Number,
      symmetry: String,
      polish: String,
      windowing: String,
      extinction: String,
      bulging: String,
    },
    
    treatment: {
      status: { type: String },
      type: { type: String },
    },
    
    origin: {
      value: String,
      reliability: String,
    },

    informationReliability: {
      measurements: {
        type: String,
        default: "Unverified",
      },
      treatment: {
        type: String,
        default: "Unverified",
      },
      origin: {
        type: String,
        default: "Unverified",
      },
    },
    photoUrl: { type: String, default: "" },
    naturalStatus: { type: String, default: "Natural" },
  },
  {
    timestamps: true,
  }
);

gemstoneSchema.index({ userId: 1, createdAt: -1 });
gemstoneSchema.index({ code: 1 }, { unique: true, sparse: true });

const Gemstone: Model<IGemstone> =
  mongoose.models.Gemstone ||
  mongoose.model<IGemstone>("Gemstone", gemstoneSchema);

export default Gemstone;
