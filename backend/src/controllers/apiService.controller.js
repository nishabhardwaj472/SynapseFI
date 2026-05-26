import ApiService from "../models/apiService.model.js";
import asyncHandler from "../utils/asyncHandler.js";

// @desc    Get all API services (with search, filter, sort, pagination)
// @route   GET /api/services
// @access  Public
export const getServices = asyncHandler(async (req, res) => {
  const { keyword, category, status, sort, page = 1, limit = 10 } = req.query;

  // Build the query object
  const query = {};

  // 1. Keyword search (text index)
  if (keyword) {
    query.$text = { $search: keyword };
  }

  // 2. Exact match filters
  if (category) query.category = category;
  if (status) query.status = status;

  // Build sort logic
  let sortOption = {};
  if (sort === "popular") sortOption.popularity = -1;
  else if (sort === "newest") sortOption.createdAt = -1;
  else if (keyword) sortOption.score = { $meta: "textScore" }; // sort by relevance if searching
  else sortOption.name = 1; // default alphabetical

  // Pagination logic
  const skip = (Number(page) - 1) * Number(limit);

  // Execute query
  const services = await ApiService.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit));

  const total = await ApiService.countDocuments(query);

  res.status(200).json({
    success: true,
    count: services.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: services,
  });
});

// @desc    Get a single API service by ID
// @route   GET /api/services/:id
// @access  Public
export const getServiceById = asyncHandler(async (req, res) => {
  const service = await ApiService.findById(req.params.id);

  if (service) {
    res.status(200).json({
      success: true,
      data: service,
    });
  } else {
    res.status(404);
    throw new Error("API Service not found");
  }
});

// @desc    Get services by exact category
// @route   GET /api/services/category/:category
// @access  Public
export const getServicesByCategory = asyncHandler(async (req, res) => {
  const services = await ApiService.find({ category: req.params.category });

  res.status(200).json({
    success: true,
    count: services.length,
    data: services,
  });
});

// @desc    Create a new API Service
// @route   POST /api/services
// @access  Private/Admin
export const createService = asyncHandler(async (req, res) => {
  const service = await ApiService.create(req.body);

  res.status(201).json({
    success: true,
    data: service,
  });
});

// @desc    Update an API Service
// @route   PUT /api/services/:id
// @access  Private/Admin
export const updateService = asyncHandler(async (req, res) => {
  let service = await ApiService.findById(req.params.id);

  if (!service) {
    res.status(404);
    throw new Error("API Service not found");
  }

  service = await ApiService.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: service,
  });
});

// @desc    Delete an API Service
// @route   DELETE /api/services/:id
// @access  Private/Admin
export const deleteService = asyncHandler(async (req, res) => {
  const service = await ApiService.findById(req.params.id);

  if (!service) {
    res.status(404);
    throw new Error("API Service not found");
  }

  await service.deleteOne();

  res.status(200).json({
    success: true,
    message: "API Service removed",
  });
});
