import mongoose from "mongoose";

const apiServiceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a service name"],
      unique: true,
      trim: true,
      maxLength: [100, "Name cannot be more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
      maxLength: [1000, "Description cannot be more than 1000 characters"],
    },
    category: {
      type: String,
      required: [true, "Please specify a category"],
      enum: [
        "Payments",
        "Identity",
        "Fraud",
        "Lending",
        "Banking",
        "Crypto",
        "Data",
      ],
    },
    pricing: {
      type: {
        type: String, // 'flat', 'usage', 'tiered'
        enum: ["flat", "usage", "tiered", "free"],
        default: "usage",
      },
      pricePerRequest: { type: Number, default: 0 },
      monthlyBase: { type: Number, default: 0 },
      currency: { type: String, default: "USD" },
    },
    status: {
      type: String,
      enum: ["active", "beta", "deprecated"],
      default: "active",
    },
    popularity: {
      type: Number,
      default: 0,
    },
    documentationUrl: {
      type: String,
      match: [
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        "Please use a valid URL with HTTP or HTTPS",
      ],
    },
    features: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Create text indexes for robust search capabilities
apiServiceSchema.index({ name: "text", description: "text", tags: "text" });

const ApiService = mongoose.model("ApiService", apiServiceSchema);

export default ApiService;
