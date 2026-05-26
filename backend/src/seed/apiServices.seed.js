import mongoose from "mongoose";
import dotenv from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import ApiService from "../models/apiService.model.js";

// Load environment variables
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../../.env");
dotenv.config({ path: envPath });

const services = [
  {
    name: "Synapse Payments Core",
    description:
      "Global payment orchestration API supporting ACH, Wire, SEPA, and instant push-to-card settlements with automatic reconciliation.",
    category: "Payments",
    pricing: {
      type: "usage",
      pricePerRequest: 0.05,
      monthlyBase: 0,
      currency: "USD",
    },
    status: "active",
    popularity: 98,
    documentationUrl: "https://docs.synapsefi.com/payments",
    features: [
      "Real-time settlement",
      "Multi-currency routing",
      "Automated ledgering",
    ],
    tags: ["payments", "ach", "wire", "sepa"],
  },
  {
    name: "Verifi Global KYC",
    description:
      "AI-driven identity verification engine with access to 200+ global identity databases. Includes biometric liveness checks and document OCR.",
    category: "Identity",
    pricing: {
      type: "usage",
      pricePerRequest: 0.45,
      monthlyBase: 0,
      currency: "USD",
    },
    status: "active",
    popularity: 95,
    documentationUrl: "https://docs.synapsefi.com/kyc",
    features: ["Biometric liveness", "Document OCR", "Sanctions screening"],
    tags: ["kyc", "identity", "compliance", "aml"],
  },
  {
    name: "Sentinel Fraud AI",
    description:
      "Machine-learning fraud detection trained on billion-scale fintech datasets. Calculates real-time risk scores for transactions.",
    category: "Fraud",
    pricing: {
      type: "usage",
      pricePerRequest: 0.01,
      monthlyBase: 50,
      currency: "USD",
    },
    status: "active",
    popularity: 92,
    documentationUrl: "https://docs.synapsefi.com/fraud",
    features: [
      "Real-time scoring",
      "Device fingerprinting",
      "Behavioral analytics",
    ],
    tags: ["fraud", "risk", "machine-learning"],
  },
  {
    name: "Atlas Loan Engine",
    description:
      "End-to-end embedded lending API. Handle origination, underwriting criteria logic, amortization schedules, and automated collections.",
    category: "Lending",
    pricing: {
      type: "usage",
      pricePerRequest: 0.2,
      monthlyBase: 199,
      currency: "USD",
    },
    status: "beta",
    popularity: 85,
    documentationUrl: "https://docs.synapsefi.com/lending",
    features: [
      "Automated underwriting",
      "Amortization calculation",
      "Credit bureau reporting",
    ],
    tags: ["lending", "credit", "bnpl"],
  },
  {
    name: "Crypto On-Ramp SDK",
    description:
      "Fiat-to-crypto bridging API with guaranteed liquidity and automated risk checks. Supports 40+ fiat currencies and 100+ tokens.",
    category: "Crypto",
    pricing: {
      type: "tiered",
      pricePerRequest: 0,
      monthlyBase: 299,
      currency: "USD",
    },
    status: "active",
    popularity: 89,
    documentationUrl: "https://docs.synapsefi.com/crypto",
    features: ["Fiat bridging", "Liquidity aggregation", "Wallet custody"],
    tags: ["crypto", "web3", "fiat"],
  },
];

const seedServices = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO_URI not found");

    await mongoose.connect(uri);
    console.log("✅ [Seed] MongoDB Connected");

    // Clear existing data
    await ApiService.deleteMany();
    console.log("🗑️  [Seed] Cleared existing API Services");

    // Insert mock data
    await ApiService.insertMany(services);
    console.log("🌱 [Seed] Successfully seeded API Services");

    process.exit(0);
  } catch (error) {
    console.error(`❌ [Seed] Error: ${error.message}`);
    process.exit(1);
  }
};

seedServices();
