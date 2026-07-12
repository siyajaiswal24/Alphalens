const { z } = require("zod");

// Final structured investment report produced by the "synthesizeReport" graph node.
const reportSchema = z.object({
    company: z.string(),
    recommendation: z.enum(["INVEST", "DON'T INVEST"]),
    confidence: z.number().min(0).max(100),
    summary: z.string(),
    businessModel: z.string(),
    financialHealth: z.string(),
    industryAnalysis: z.string(),
    competitiveAdvantage: z.string(),
    valuation: z.string(),
    growthPotential: z.string(),
    riskAnalysis: z.string(),
    pros: z.array(z.string()).min(1).max(6),
    cons: z.array(z.string()).min(1).max(6),
});

// Lightweight structured output produced by the "analyzeSentiment" graph node.
const sentimentSchema = z.object({
    sentiment: z.enum(["Positive", "Neutral", "Negative"]),
    sentimentScore: z.number().min(-100).max(100),
    summary: z.string(),
});

module.exports = { reportSchema, sentimentSchema };
