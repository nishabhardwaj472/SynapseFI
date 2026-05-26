import Recommendation from "../models/recommendation.model.js";
import { generateFintechRecommendations } from "../services/ai.service.js";
import asyncHandler from "../utils/asyncHandler.js";

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Basic sanitization: strip HTML-ish content and normalize whitespace */
const sanitizeIdea = (raw) =>
  raw.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

/** Map Gemini category → CSS color token used by the frontend UI */
const CATEGORY_COLOR_MAP = {
  Payments:   "brand",
  Identity:   "brand-cyan",
  Fraud:      "warning",
  Lending:    "brand-purple",
  Banking:    "brand-cyan",
  Crypto:     "brand",
  Data:       "success",
  Treasury:   "brand-purple",
  Compliance: "warning",
};

// ── Controllers ───────────────────────────────────────────────────────────────

// @desc    Generate AI API recommendations for a startup idea
// @route   POST /api/ai/recommend
// @access  Private
export const recommendApis = asyncHandler(async (req, res) => {
  const rawIdea = req.body.startupIdea || req.body.idea || "";

  // 1. Validate
  if (!rawIdea || rawIdea.trim().length < 10) {
    res.status(400);
    throw new Error("Please provide a detailed startup idea (minimum 10 characters).");
  }
  if (rawIdea.length > 2000) {
    res.status(400);
    throw new Error("Startup idea must be under 2000 characters.");
  }

  const startupIdea = sanitizeIdea(rawIdea);
  console.log(`🚀 [AI Controller] Generating recommendations for user ${req.user._id}`);

  // 2. Call Gemini via service (handles retries internally)
  const aiData = await generateFintechRecommendations(startupIdea);

  // 3. Persist to MongoDB — store the full rich response
  const recommendation = await Recommendation.create({
    user: req.user._id,
    startupIdea,
    startupType:            aiData.startupType            || "Unknown",
    summary:                aiData.summary                || "",
    recommendedApis:        (aiData.recommendedApis || []).map((api) => ({
      name:           api.name           || "",
      category:       api.category       || "Data",
      confidence:     Number(api.confidence)    || 80,
      estimatedCost:  api.estimatedCost  || "Contact us",
      monthlyEstimate: Number(api.monthlyEstimate) || 0,
      reason:         api.reason         || "",
      priority:       api.priority       || "recommended",
    })),
    pricingEstimate: {
      totalMonthly: Number(aiData.pricingEstimate?.totalMonthly) || 0,
      currency:     aiData.pricingEstimate?.currency    || "USD",
      assumption:   aiData.pricingEstimate?.assumption  || "",
      breakdown:    (aiData.pricingEstimate?.breakdown || []).map((b) => ({
        item: b.item || "",
        cost: Number(b.cost) || 0,
      })),
    },
    complianceNotes:          aiData.complianceNotes          || [],
    architectureSuggestions:  aiData.architectureSuggestions  || [],
    riskLevel:                aiData.riskLevel                || "Medium",
    fraudRiskFactors:         aiData.fraudRiskFactors         || [],
    geographicConsiderations: aiData.geographicConsiderations || [],
  });

  // 4. Augment response with color tokens for the frontend (computed, not stored)
  const enrichedApis = recommendation.recommendedApis.map((api) => ({
    ...api.toObject(),
    color: CATEGORY_COLOR_MAP[api.category] || "brand",
  }));

  console.log(`✅ [AI Controller] Saved recommendation ${recommendation._id}`);

  res.status(201).json({
    success: true,
    data: {
      ...recommendation.toObject(),
      recommendedApis: enrichedApis,
    },
  });
});

// @desc    Get logged-in user's AI recommendation history
// @route   GET /api/ai/history
// @access  Private
export const getRecommendationHistory = asyncHandler(async (req, res) => {
  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(50, parseInt(req.query.limit) || 10);
  const skip  = (page - 1) * limit;

  const [history, total] = await Promise.all([
    Recommendation.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-__v"),
    Recommendation.countDocuments({ user: req.user._id }),
  ]);

  // Enrich with color tokens for consistent frontend rendering
  const enriched = history.map((rec) => ({
    ...rec.toObject(),
    recommendedApis: rec.recommendedApis.map((api) => ({
      ...api.toObject(),
      color: CATEGORY_COLOR_MAP[api.category] || "brand",
    })),
  }));

  res.status(200).json({
    success: true,
    count:  history.length,
    total,
    page,
    pages:  Math.ceil(total / limit),
    data:   enriched,
  });
});
