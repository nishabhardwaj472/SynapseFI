import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildFintechPrompt } from "../utils/aiPromptBuilder.js";

// Validate API key once at module load time so the server fails fast
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error(
    "❌ [AI Service] GEMINI_API_KEY is not set. AI features will be unavailable."
  );
}

// Reuse the same client instance across requests (avoid reinitialising on every call)
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Calls Google Gemini with a fintech-architect system prompt and returns
 * a structured recommendation object matching the full schema.
 *
 * Retry logic: attempts up to MAX_RETRIES times with exponential back-off
 * before throwing so transient Gemini errors don't surface as user errors.
 *
 * @param {string} startupIdea - Raw user input describing their startup
 * @returns {Promise<object>}  Parsed structured JSON from Gemini
 */
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 800;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateFintechRecommendations = async (startupIdea) => {
  if (!genAI) {
    throw new Error(
      "GEMINI_API_KEY is missing from environment variables. AI recommendations are unavailable."
    );
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.4,       // Lower temperature = more deterministic structured output
      topP: 0.8,
      maxOutputTokens: 2048,
    },
  });

  const prompt = buildFintechPrompt(startupIdea);

  let lastError;
  for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt++) {
    try {
      console.log(
        `🤖 [AI Service] Calling Gemini (attempt ${attempt}) for idea: "${startupIdea.slice(0, 60)}..."`
      );

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const rawText = response.text();

      // Strip any accidental markdown fences Gemini may still wrap despite the instruction
      const cleaned = rawText
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```\s*$/i, "")
        .trim();

      const parsed = JSON.parse(cleaned);

      // Lightweight schema validation — catch malformed responses before they reach the DB
      if (!parsed.recommendedApis || !Array.isArray(parsed.recommendedApis)) {
        throw new Error("Gemini response is missing the 'recommendedApis' array.");
      }
      if (typeof parsed.pricingEstimate?.totalMonthly !== "number") {
        throw new Error("Gemini response is missing a numeric 'pricingEstimate.totalMonthly'.");
      }

      console.log(
        `✅ [AI Service] Gemini returned ${parsed.recommendedApis.length} recommendations for "${parsed.startupType}"`
      );
      return parsed;
    } catch (error) {
      lastError = error;
      console.warn(
        `⚠️ [AI Service] Attempt ${attempt} failed: ${error.message}`
      );
      if (attempt <= MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS * attempt); // exponential back-off
      }
    }
  }

  console.error("❌ [AI Service] All Gemini attempts exhausted:", lastError.message);
  throw new Error(
    "The AI service failed to generate recommendations. Please try again."
  );
};
