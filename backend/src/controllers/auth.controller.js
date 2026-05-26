import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
export const signupUser = asyncHandler(async (req, res) => {
  console.log(`📥 [Auth] Incoming signup request for email: ${req.body?.email}`);
  const { name, email, password } = req.body;

  // 1. Validate inputs
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email, and password");
  }

  // 2. Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists with this email");
  }

  // 3. Create the user
  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    // 4. Generate token and set cookie
    const token = generateToken(res, user._id);

    console.log(`✅ [Auth] User signed up successfully: ${user.email}`);
    res.status(201).json({
      success: true,
      token,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data received");
  }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  console.log(`📥 [Auth] Incoming login request for email: ${req.body?.email}`);
  const { email, password } = req.body;

  // 1. Validate inputs
  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide an email and password");
  }

  // 2. Check for user by email, and explicitly select password to compare
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  // 3. Check if password matches
  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  // 4. Generate token and set cookie
  const token = generateToken(res, user._id);

  console.log(`✅ [Auth] User logged in successfully: ${user.email}`);

  res.status(200).json({
    success: true,
    token,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
export const logoutUser = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0), // Expire the cookie immediately
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

// @desc    Get current logged in user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  console.log(`🔍 [Auth] Verifying session for user ID: ${req.user?._id}`);
  // req.user is set in the auth middleware
  const user = await User.findById(req.user._id);

  if (user) {
    console.log(`✅ [Auth] Session verified for: ${user.email}`);
    res.status(200).json({
      success: true,
      data: user,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});
