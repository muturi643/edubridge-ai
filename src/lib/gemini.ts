import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined in environment variables");
}

const genAI = new GoogleGenerativeAI(apiKey);

// We use the 'gemini-1.5-flash' or 'gemini-3-flash' equivalent for speed/cost
// Assuming standard Gemini Pro for this implementation
export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const jsonModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: { responseMimeType: "application/json" }
});