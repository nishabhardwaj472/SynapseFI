import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    apiService: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ApiService",
      required: true,
    },
    plan: {
      type: String,
      enum: ["starter", "pro", "enterprise", "custom"],
      default: "starter",
    },
    status: {
      type: String,
      enum: ["active", "suspended", "canceled"],
      default: "active",
    },
    activatedAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      // Optional field for fixed-term subscriptions
    },
  },
  {
    timestamps: true,
  }
);

// Prevent a user from having duplicate active subscriptions to the same exact service
// We use a compound index on user and apiService where status is 'active'
subscriptionSchema.index(
  { user: 1, apiService: 1 },
  { unique: true, partialFilterExpression: { status: "active" } }
);

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
