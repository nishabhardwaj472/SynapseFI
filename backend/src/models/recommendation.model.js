import mongoose from "mongoose";

const recommendedApiSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Payments", "Identity", "Fraud", "Lending", "Banking", "Crypto", "Data", "Treasury", "Compliance"],
      required: true,
    },
    confidence: { type: Number, min: 0, max: 100, required: true },
    estimatedCost: { type: String, required: true },
    monthlyEstimate: { type: Number, default: 0 },
    reason: { type: String, required: true },
    priority: { type: String, enum: ["critical", "recommended", "optional"], default: "recommended" },
  },
  { _id: false }
);

const pricingBreakdownSchema = new mongoose.Schema(
  {
    item: { type: String, required: true },
    cost: { type: Number, required: true },
  },
  { _id: false }
);

const recommendationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    startupIdea: {
      type: String,
      required: [true, "Startup idea is required"],
      trim: true,
      maxLength: 2000,
    },
    // ── AI-generated fields ──────────────────────────────────────────────────
    startupType: { type: String, required: true },
    summary: { type: String, default: "" },

    recommendedApis: {
      type: [recommendedApiSchema],
      default: [],
    },

    pricingEstimate: {
      totalMonthly: { type: Number, default: 0 },
      currency: { type: String, default: "USD" },
      assumption: { type: String, default: "" },
      breakdown: { type: [pricingBreakdownSchema], default: [] },
    },

    complianceNotes: { type: [String], default: [] },
    architectureSuggestions: { type: [String], default: [] },

    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true,
    },

    fraudRiskFactors: { type: [String], default: [] },
    geographicConsiderations: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

// Index for fast per-user history lookups
recommendationSchema.index({ user: 1, createdAt: -1 });

const Recommendation = mongoose.model("Recommendation", recommendationSchema);

export default Recommendation;
