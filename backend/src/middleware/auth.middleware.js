import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * Middleware to protect routes.
 * Checks for a valid JWT in the cookies or Authorization header (Bearer token).
 * Attaches the authenticated user to `req.user`.
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // 1. Check for token in cookies
  if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  } 
  // 2. Fallback: Check for token in Authorization header (Bearer token)
  else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // If no token is found
  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token provided");
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch the user and attach to req.user (excluding password)
    req.user = await User.findById(decoded.userId).select("-password");

    if (!req.user) {
      res.status(401);
      throw new Error("Not authorized, user not found");
    }

    next();
  } catch (error) {
    console.error("❌ [Auth] Token verification failed:", error.message);
    res.status(401);
    throw new Error("Not authorized, token failed or expired");
  }
});

/**
 * Middleware to authorize admin-only routes.
 * Must be used AFTER the `protect` middleware.
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403); // Forbidden
    throw new Error("Not authorized as an admin");
  }
};
