import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Route imports
import authRoutes from "./routes/auth.routes.js";
import apiServiceRoutes from "./routes/apiService.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";
import aiRoutes from "./routes/ai.routes.js";

// Middleware imports
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────
const corsOrigin = process.env.CLIENT_URL || "http://localhost:8080";
console.log("🌐 [Server] CORS enabled for origin:", corsOrigin);

app.use(cors({
  origin: [corsOrigin, "http://localhost:8080"], // Explicitly allowing 8080 per user requirement
  credentials: true, // Allow cookies to be sent
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ── API Routes ──────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/services", apiServiceRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/ai", aiRoutes);

// ── Health check ────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── 404 handler ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// ── Error handler ───────────────────────────────────────────────────────────
app.use(errorHandler);

export default app;