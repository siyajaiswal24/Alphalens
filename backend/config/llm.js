const { ChatOpenAI } = require("@langchain/openai");

const PROVIDER = (process.env.LLM_PROVIDER || "openrouter").toLowerCase();

function buildOpenRouterModel() {
    if (!process.env.OPENROUTER_API_KEY) {
        throw new Error("OPENROUTER_API_KEY is not set. Add it to backend/.env");
    }
    return new ChatOpenAI({
        model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
        temperature: 0.2,
        apiKey: process.env.OPENROUTER_API_KEY,
        configuration: {
            baseURL: "https://openrouter.ai/api/v1",
        },
    });
}

function buildOpenAiModel() {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not set. Add it to backend/.env");
    }
    return new ChatOpenAI({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.2,
        apiKey: process.env.OPENAI_API_KEY,
    });
}

function buildGeminiModel() {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not set. Add it to backend/.env");
    }
    // Lazy require so the app doesn't need @langchain/google-genai installed
    // unless it's actually selected via LLM_PROVIDER=gemini.
    const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
    return new ChatGoogleGenerativeAI({
        model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
        temperature: 0.2,
        apiKey: process.env.GEMINI_API_KEY,
    });
}

/**
 * Returns a LangChain chat model based on LLM_PROVIDER (openrouter | openai | gemini).
 * Swapping providers never touches graphService.js — every node just calls
 * model.invoke()/withStructuredOutput() against whatever this returns.
 */
function getModel() {
    switch (PROVIDER) {
        case "openai":
            return buildOpenAiModel();
        case "gemini":
            return buildGeminiModel();
        case "openrouter":
        default:
            return buildOpenRouterModel();
    }
}

module.exports = { getModel, PROVIDER };
