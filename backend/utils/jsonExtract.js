/**
 * LLMs occasionally wrap JSON in markdown fences or add stray text even when
 * explicitly told not to. This is the fallback path used only when structured
 * tool-calling output (withStructuredOutput) isn't available for the active model.
 */
function extractJson(text) {
    if (typeof text !== "string") return text;

    let cleaned = text.trim();
    cleaned = cleaned.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1 || end < start) {
        throw new Error("No JSON object found in LLM response");
    }

    return JSON.parse(cleaned.slice(start, end + 1));
}

module.exports = { extractJson };
