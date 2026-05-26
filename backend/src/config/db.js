import mongoose from "mongoose";

// ─── MongoDB Atlas Checklist ───────────────────────────────────────────────
// Before running, make sure you have:
//  1. Whitelisted your IP (or 0.0.0.0/0 for dev) in Atlas → Network Access
//  2. Created a DB user with read/write permissions in Atlas → Database Access
//  3. Confirmed the cluster is ACTIVE (not paused) in Atlas → Clusters
//  4. Verified credentials match exactly (username, password, cluster host)
// ──────────────────────────────────────────────────────────────────────────

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  // ── Phase 1: Verify env variable loaded ──────────────────────────────────
  if (!uri) {
    console.error("❌ [DB] MONGO_URI is not defined in environment variables.");
    console.error("   → Check that .env exists in the backend root folder.");
    console.error("   → Ensure the variable name is exactly: MONGO_URI");
    process.exit(1);
  }

  // ── Phase 2: Basic URI format validation ─────────────────────────────────
  if (!uri.startsWith("mongodb+srv://") && !uri.startsWith("mongodb://")) {
    console.error("❌ [DB] MONGO_URI has an invalid format.");
    console.error("   → Atlas URIs must start with: mongodb+srv://");
    console.error(`   → Got: ${uri.slice(0, 30)}...`);
    process.exit(1);
  }

  console.log("🔌 [DB] Connecting to MongoDB Atlas...");
  console.log(`   → Host: ${uri.split("@")[1]?.split("/")[0] ?? "unknown"}`);

  try {
    const conn = await mongoose.connect(uri, {
      // ── Timeout settings — prevent silent hanging ──────────────────────
      serverSelectionTimeoutMS: 8000,   // fail fast if Atlas unreachable (8s)
      connectTimeoutMS: 10000,          // TCP connect timeout
      socketTimeoutMS: 45000,           // idle socket timeout
      // ── Connection pool ───────────────────────────────────────────────
      maxPoolSize: 10,
    });

    console.log(`✅ [DB] MongoDB Connected → ${conn.connection.host}`);
    console.log(`   → Database: ${conn.connection.name}`);

  } catch (err) {
    console.error("\n❌ [DB] MongoDB connection FAILED:");
    console.error(`   → Error: ${err.message}`);

    // ── Actionable error hints ────────────────────────────────────────────
    if (err.message.includes("ENOTFOUND") || err.message.includes("querySrv")) {
      console.error("\n💡 DNS lookup failed. Check:");
      console.error("   • The cluster hostname in MONGO_URI is correct");
      console.error("   • Your internet connection is active");
    } else if (err.message.includes("Authentication failed")) {
      console.error("\n💡 Authentication error. Check:");
      console.error("   • Atlas → Database Access: username & password");
      console.error("   • Special characters in password must be URL-encoded");
    } else if (err.message.includes("Server selection timed out")) {
      console.error("\n💡 Connection timed out. Most common causes:");
      console.error("   • ⚠️  IP not whitelisted → Atlas → Network Access → Add 0.0.0.0/0");
      console.error("   • Atlas cluster is paused → Atlas → Clusters → Resume");
      console.error("   • Firewall / VPN blocking outbound port 27017");
    } else if (err.message.includes("bad auth")) {
      console.error("\n💡 Bad credentials. Check:");
      console.error("   • Username/password in the URI matches Atlas DB user");
    }

    process.exit(1);
  }
};

export default connectDB;
