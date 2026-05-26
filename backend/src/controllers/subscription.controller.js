import Subscription from "../models/subscription.model.js";
import ApiService from "../models/apiService.model.js";
import asyncHandler from "../utils/asyncHandler.js";

// @desc    Subscribe user to an API service
// @route   POST /api/subscriptions
// @access  Private
export const subscribeToService = asyncHandler(async (req, res) => {
  const { apiServiceId, plan } = req.body;

  // 1. Verify service exists
  const service = await ApiService.findById(apiServiceId);
  if (!service) {
    res.status(404);
    throw new Error("API Service not found");
  }

  // 2. Check for duplicate active subscription
  const existingSub = await Subscription.findOne({
    user: req.user._id,
    apiService: apiServiceId,
    status: "active",
  });

  if (existingSub) {
    res.status(400);
    throw new Error("You are already actively subscribed to this service");
  }

  // 3. Create subscription
  const subscription = await Subscription.create({
    user: req.user._id,
    apiService: apiServiceId,
    plan: plan || "starter",
  });

  // Populate service details for the response
  await subscription.populate("apiService", "name category pricing");

  res.status(201).json({
    success: true,
    data: subscription,
  });
});

// @desc    Get logged-in user's subscriptions
// @route   GET /api/subscriptions/my
// @access  Private
export const getMySubscriptions = asyncHandler(async (req, res) => {
  const subscriptions = await Subscription.find({ user: req.user._id })
    .populate("apiService", "name category description pricing status")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: subscriptions.length,
    data: subscriptions,
  });
});

// @desc    Cancel/Deactivate a subscription
// @route   DELETE /api/subscriptions/:id
// @access  Private
export const cancelSubscription = asyncHandler(async (req, res) => {
  const subscription = await Subscription.findById(req.params.id);

  if (!subscription) {
    res.status(404);
    throw new Error("Subscription not found");
  }

  // Ensure user owns this subscription
  if (subscription.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to cancel this subscription");
  }

  // Soft delete / cancel
  subscription.status = "canceled";
  await subscription.save();

  res.status(200).json({
    success: true,
    message: "Subscription successfully canceled",
    data: subscription,
  });
});
